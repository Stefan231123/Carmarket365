import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useCountry } from '@/contexts/CountryContext';
import { useTranslation } from '@/hooks/useTranslation';
import { getAvailableCountries, CountryConfig } from '@shared/country-config';
import { redirectService } from '@shared/redirect-service';

interface CountrySwitcherProps {
  className?: string;
  variant?: string; // Used by LanguageSelector component
}

export function CountrySwitcher({ className, variant }: CountrySwitcherProps) {
  const { country, currentLanguage, setLanguage } = useCountry();
  const { t } = useTranslation();
  
  const handleLanguageChange = (languageCode: string) => {
    // Use the CountryContext setLanguage function
    setLanguage(languageCode);
    
    // Also update URL for browser history
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('country', 'mk');
      url.searchParams.set('lang', languageCode);
      window.history.pushState({}, '', url.toString());
    }
  };

  // Get current language details
  const currentLanguageDetails = country?.languages.find(lang => lang.code === currentLanguage);
  
  return (
    <Select value={currentLanguage} onValueChange={handleLanguageChange}>
      <SelectTrigger
        aria-label={`${t('header.chooseLanguage', 'Language')}: ${currentLanguageDetails?.name ?? currentLanguage}`}
        className={`w-auto min-w-[44px] min-h-[44px] border-none bg-transparent hover:bg-white/10 ${className}`}
      >
        <SelectValue>
          <span className="text-lg" aria-hidden="true">{currentLanguageDetails?.flag}</span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {country?.languages.map((language) => (
          <SelectItem key={language.code} value={language.code}>
            <div className="flex items-center gap-2">
              <span className="text-lg">{language.flag}</span>
              <div>
                <div className="font-medium">{language.name}</div>
                <div className="text-xs text-muted-foreground">
                  {language.code === 'mk' ? 'Македонски јазик' : 'Gjuha shqipe'}
                </div>
              </div>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}