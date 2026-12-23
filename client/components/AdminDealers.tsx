import { useCallback, useEffect, useState } from 'react';
import { Building2, Calendar, Mail, MapPin, Phone } from 'lucide-react';
import { apiClient, type AdminDealer, type DealerStatus } from '@shared/api-client';
import { useTranslation } from '../hooks/useTranslation';
import { useLocationName } from '@/hooks/useLocationName';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

type Decision = Exclude<DealerStatus, 'PENDING'>;

const DECISIONS: Record<DealerStatus, Decision[]> = {
  PENDING: ['APPROVED', 'REJECTED'],
  APPROVED: ['SUSPENDED'],
  SUSPENDED: ['APPROVED', 'REJECTED'],
  REJECTED: ['APPROVED'],
};

const ACTION_KEY: Record<Decision, string> = {
  APPROVED: 'approve',
  REJECTED: 'reject',
  SUSPENDED: 'suspend',
};

const BADGE_CLASS: Record<DealerStatus, string> = {
  PENDING: 'bg-amber-100 text-amber-900',
  APPROVED: 'bg-green-100 text-green-900',
  SUSPENDED: 'bg-red-100 text-red-900',
  REJECTED: 'bg-zinc-200 text-foreground',
};

// Unset and pending first. The sort is stable, so newest sign-ups stay on top.
const RANK: Record<DealerStatus, number> = { PENDING: 0, APPROVED: 1, SUSPENDED: 2, REJECTED: 3 };
const statusOf = (dealer: AdminDealer): DealerStatus => dealer.dealerStatus ?? 'PENDING';

// Colours are spelled out (here and on the dialog) because bg-primary and
// bg-background render with no background in this theme.
const SOLID_BUTTON = 'bg-primary text-white hover:bg-primary/90';

export function AdminDealers() {
  const { t } = useTranslation();
  const locationName = useLocationName();
  const [dealers, setDealers] = useState<AdminDealer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [updateFailed, setUpdateFailed] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  // Kept after the dialog closes so its text does not blank during the fade-out.
  const [pending, setPending] = useState<{ dealer: AdminDealer; decision: Decision } | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    setLoadFailed(false);
    try {
      setDealers(await apiClient.getDealers());
    } catch (error) {
      console.error('Failed to load dealers:', error);
      setLoadFailed(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const applyDecision = async () => {
    if (!pending) return;
    const { dealer, decision } = pending;
    setSavingId(dealer.id);
    setUpdateFailed(false);
    try {
      await apiClient.updateDealerStatus(dealer.id, decision);
      setDealers(current =>
        current.map(d => (d.id === dealer.id ? { ...d, dealerStatus: decision } : d)),
      );
    } catch (error) {
      console.error('Failed to update dealer status:', error);
      setUpdateFailed(true);
    } finally {
      setSavingId(null);
    }
  };

  const nameOf = (dealer: AdminDealer) => dealer.dealerName || dealer.name || dealer.email;
  // DD.MM.YYYY in every language: browsers without Macedonian date names fall back to English.
  const signUpDate = (dealer: AdminDealer) =>
    new Date(dealer.createdAt).toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

  const sorted = [...dealers].sort((a, b) => RANK[statusOf(a)] - RANK[statusOf(b)]);
  const waiting = dealers.filter(d => statusOf(d) === 'PENDING').length;

  return (
    <Card className="border-zinc-100 rounded-2xl mt-4 sm:mt-6">
      <CardHeader>
        <CardTitle>{t('adminDashboard.dealers.title')}</CardTitle>
        <CardDescription>{t('adminDashboard.dealers.description')}</CardDescription>
        {!isLoading && !loadFailed && dealers.length > 0 && (
          <p className="text-sm font-medium">{t('adminDashboard.dealers.waiting', { count: waiting })}</p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {updateFailed && (
          <p role="alert" className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            {t('adminDashboard.dealers.updateError')}
          </p>
        )}

        {isLoading ? (
          <p className="text-center text-muted-foreground">{t('adminDashboard.dealers.loading')}</p>
        ) : loadFailed ? (
          <div role="alert" className="text-center space-y-3">
            <p className="text-sm text-red-700">{t('adminDashboard.dealers.loadError')}</p>
            <Button variant="outline" size="sm" onClick={load}>
              {t('adminDashboard.dealers.retry')}
            </Button>
          </div>
        ) : sorted.length === 0 ? (
          <p className="text-center text-muted-foreground">{t('adminDashboard.dealers.empty')}</p>
        ) : (
          <ul className="space-y-3">
            {sorted.map(dealer => {
              const phone = dealer.dealerPhoneNumber || dealer.phone;
              return (
                <li
                  key={dealer.id}
                  className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 border border-zinc-100 rounded-2xl"
                >
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium break-words">{nameOf(dealer)}</span>
                      <Badge variant="outline" className={`rounded-full border-none ${BADGE_CLASS[statusOf(dealer)]}`}>
                        {t(`adminDashboard.dealers.status.${dealer.dealerStatus ?? 'notSet'}`)}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <a href={`mailto:${dealer.email}`} className="flex items-center gap-1 break-all hover:underline">
                        <Mail className="h-3.5 w-3.5 shrink-0" />
                        {dealer.email}
                      </a>
                      {phone ? (
                        <a href={`tel:${phone}`} className="flex items-center gap-1 hover:underline">
                          <Phone className="h-3.5 w-3.5 shrink-0" />
                          {phone}
                        </a>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 shrink-0" />—
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {locationName(dealer.dealerCity) || '—'}
                      </span>
                      {dealer.dealerBusinessNumber && (
                        <span className="flex items-center gap-1">
                          {t('auth.vatNumber')}: {dealer.dealerBusinessNumber}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 shrink-0" />
                        {t('adminDashboard.dealers.signedUp', { date: signUpDate(dealer) })}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    {DECISIONS[statusOf(dealer)].map(decision => (
                      <Button
                        key={decision}
                        size="sm"
                        variant={decision === 'APPROVED' ? 'default' : 'outline'}
                        className={`rounded-full min-h-[40px] ${decision === 'APPROVED' ? SOLID_BUTTON : ''}`}
                        disabled={savingId !== null}
                        onClick={() => {
                          setPending({ dealer, decision });
                          setConfirmOpen(true);
                        }}
                      >
                        {t(`adminDashboard.dealers.actions.${ACTION_KEY[decision]}`)}
                      </Button>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        {pending && (
          <AlertDialogContent className="bg-white">
            <AlertDialogHeader>
              <AlertDialogTitle>
                {t(`adminDashboard.dealers.confirm.${pending.decision}.title`, { name: nameOf(pending.dealer) })}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {t(`adminDashboard.dealers.confirm.${pending.decision}.description`)}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t('adminDashboard.dealers.actions.cancel')}</AlertDialogCancel>
              <AlertDialogAction className={SOLID_BUTTON} onClick={applyDecision}>
                {t(`adminDashboard.dealers.actions.${ACTION_KEY[pending.decision]}`)}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        )}
      </AlertDialog>
    </Card>
  );
}
