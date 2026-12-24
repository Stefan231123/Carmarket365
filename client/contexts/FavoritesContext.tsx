import { createContext, useContext, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { apiClient } from '@shared/api-client';
import { useSafeAuth } from '@/contexts/AuthContextSafe';
import { useTranslation } from '@/hooks/useTranslation';

// One-shot per session: after showing the "sign in to keep favorites" nudge
// once, don't nag the user again on subsequent hearts.
const NUDGE_KEY = "cm365_fav_signin_nudge_shown";

interface FavoriteCar {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  image?: string;
  images?: string[];
  mileage?: number;
  fuelType?: string;
  location?: string;
  dateAdded: string;
  /** Saved while signed out; copied to the account at the next sign-in. */
  localOnly?: boolean;
}

interface FavoritesContextType {
  favorites: FavoriteCar[];
  isFavorite: (carId: string) => boolean;
  addToFavorites: (car: Omit<FavoriteCar, 'dateAdded'>) => void;
  removeFromFavorites: (carId: string) => void;
  toggleFavorite: (car: Omit<FavoriteCar, 'dateAdded'>) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const FAVORITES_STORAGE_KEY = "car_market_favorites";

interface FavoritesProviderProps {
  children: React.ReactNode;
}

export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<FavoriteCar[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { user, isLoading: authLoading } = useSafeAuth();
  const { t } = useTranslation();

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (stored) {
        const parsedFavorites = JSON.parse(stored);
        setFavorites(parsedFavorites);
      }
    } catch (error) {
      console.error("Failed to load favorites from localStorage:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // The account's saved cars are authoritative for a signed-in user, including an
  // empty list (every saved car was deleted, hidden or sold). Visitors keep theirs
  // in this browser; those move to the account at sign-in.
  const userId = user?.id;
  const previousUserId = useRef(userId);
  useEffect(() => {
    if (!isLoaded || authLoading) return;
    const signedOut = !!previousUserId.current && !userId;
    previousUserId.current = userId;
    if (!userId) {
      if (signedOut) setFavorites([]); // don't show them to the next person on this device
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const local = favorites.filter((fav) => fav.localOnly);
        await Promise.allSettled(local.map((fav) => apiClient.saveCar(fav.id)));
        const list = await apiClient.getUserSavedCars();
        if (cancelled) return;
        setFavorites(list.map((sc: any) => ({
          id: sc.car?.id || sc.id,
          make: sc.car?.make || '',
          model: sc.car?.model || '',
          year: sc.car?.year || 0,
          price: sc.car?.price || 0,
          mileage: sc.car?.mileage,
          fuelType: sc.car?.fuelType,
          location: sc.car?.location,
          image: sc.car?.images?.[0]?.url || sc.car?.images?.[0]?.thumbnailUrl || '',
          images: sc.car?.images?.map((img: any) => img.url) || [],
          dateAdded: sc.createdAt || new Date().toISOString(),
        })));
      } catch (err) {
        console.warn('Favorites sync failed, keeping the local copy:', err);
      }
    })();
    return () => { cancelled = true; };
    // Runs once per account, not on every heart
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, authLoading, isLoaded]);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
      } catch (error) {
        console.error("Failed to save favorites to localStorage:", error);
      }
    }
  }, [favorites, isLoaded]);

  const isFavorite = (carId: string): boolean => {
    return favorites.some(fav => fav.id === carId);
  };

  const addToFavorites = (car: Omit<FavoriteCar, 'dateAdded'>) => {
    setFavorites(prev => {
      if (prev.some(fav => fav.id === car.id)) {
        return prev;
      }
      const newFavorite: FavoriteCar = {
        ...car,
        dateAdded: new Date().toISOString(),
        ...(user ? {} : { localOnly: true }),
      };
      return [newFavorite, ...prev];
    });

    // Sync with backend — silent for 401 (not logged in), log real errors
    apiClient.saveCar(car.id).catch((err) => {
      const isUnauth = err?.message?.includes('401') || err?.message?.includes('Unauthorized');
      if (isUnauth) {
        // Anonymous save — favorites live in localStorage. Nudge them to sign
        // in once per session so they know these won't follow them to
        // another device / a cleared browser.
        try {
          if (!sessionStorage.getItem(NUDGE_KEY)) {
            sessionStorage.setItem(NUDGE_KEY, "1");
            toast(t('savedCars.savedLocally.title'), {
              description: t('savedCars.savedLocally.description'),
              action: {
                label: t('savedCars.savedLocally.signIn'),
                onClick: () => { window.location.href = "/signin"; },
              },
              duration: 6000,
            });
          }
        } catch { /* private-mode / disabled storage — fail quietly */ }
      } else if (err?.message) {
        console.warn('Failed to sync saved car to backend:', err.message);
      }
    });
  };

  const removeFromFavorites = (carId: string) => {
    setFavorites(prev => prev.filter(fav => fav.id !== carId));

    // Sync with backend — silent for 401 (not logged in), log real errors
    apiClient.unsaveCar(carId).catch((err) => {
      if (err?.message && !err.message.includes('401') && !err.message.includes('Unauthorized')) {
        console.warn('Failed to sync removed car from backend:', err.message);
      }
    });
  };

  const toggleFavorite = (car: Omit<FavoriteCar, 'dateAdded'>) => {
    if (isFavorite(car.id)) {
      removeFromFavorites(car.id);
    } else {
      addToFavorites(car);
    }
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  const value: FavoritesContextType = {
    favorites,
    isFavorite,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    clearFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
