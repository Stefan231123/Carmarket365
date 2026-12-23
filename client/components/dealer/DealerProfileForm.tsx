import { FormEvent, useEffect, useRef, useState } from 'react';
import { Building2 } from 'lucide-react';
import { apiClient, DealerProfileFields } from '@shared/api-client';
import { useTranslation } from '../../hooks/useTranslation';
import { uploadLogo } from '../../lib/image-upload';
import { LoadingSpinner } from '../LoadingSpinner';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

const LOGO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_LOGO_BYTES = 5 * 1024 * 1024;

const TEXT_FIELDS = [
  ['dealerName', 'businessName', 100],
  ['dealerAddress', 'address', 200],
  ['dealerCity', 'city', 100],
  ['dealerPhoneNumber', 'phone', 30],
  ['dealerWebsite', 'website', 300],
] as const;

type Status = { kind: 'saved' } | { kind: 'error'; message: string } | null;

export default function DealerProfileForm() {
  const { t } = useTranslation();
  const fileInput = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<DealerProfileFields | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  useEffect(() => {
    apiClient.getMyDealerProfile().then(setProfile).catch(() => setLoadFailed(true));
  }, []);

  if (loadFailed) {
    return <p role="alert" className="py-8 text-center text-red-600">{t('dealerDashboard.profile.loadError')}</p>;
  }
  if (!profile) {
    return <div className="py-8 text-center"><LoadingSpinner /></div>;
  }

  const set = (key: keyof DealerProfileFields, value: string) => {
    setProfile((current) => ({ ...current, [key]: value }));
    setStatus(null);
  };

  // Send only what is given, so a logo change does not save half-typed text
  const save = async (changes: DealerProfileFields) => {
    setBusy(true);
    setStatus(null);
    try {
      const saved = await apiClient.updateMyDealerProfile(changes);
      setProfile((current) =>
        Object.keys(changes).length === 1 ? { ...current, dealerLogoUrl: saved.dealerLogoUrl } : saved,
      );
      setStatus({ kind: 'saved' });
    } catch (err) {
      const detail = err instanceof Error ? ` (${err.message})` : '';
      setStatus({ kind: 'error', message: t('dealerDashboard.profile.saveError') + detail });
    } finally {
      setBusy(false);
    }
  };

  const handleLogo = async (file: File | undefined) => {
    if (!file) return;
    if (!LOGO_TYPES.includes(file.type)) {
      setStatus({ kind: 'error', message: t('dealerDashboard.profile.badType') });
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      setStatus({ kind: 'error', message: t('dealerDashboard.profile.tooLarge') });
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      await save({ dealerLogoUrl: await uploadLogo(file) });
    } catch (err) {
      const detail = err instanceof Error ? ` (${err.message})` : '';
      setStatus({ kind: 'error', message: t('dealerDashboard.profile.saveError') + detail });
      setBusy(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const { dealerLogoUrl: _logo, ...text } = profile;
    save(Object.fromEntries(Object.entries(text).map(([key, value]) => [key, value ?? ''])));
  };

  return (
    <Card className="border-zinc-100 rounded-2xl">
      <CardHeader>
        <CardTitle>{t('dealerDashboard.profile.title')}</CardTitle>
        <CardDescription>{t('dealerDashboard.profile.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl border border-zinc-100 bg-white flex items-center justify-center">
              {profile.dealerLogoUrl ? (
                <img src={profile.dealerLogoUrl} alt={t('dealerDashboard.profile.logo')} className="h-full w-full object-contain" />
              ) : (
                <Building2 className="h-10 w-10 text-muted-foreground" />
              )}
            </div>
            <div className="space-y-2">
              <input
                ref={fileInput}
                type="file"
                accept={LOGO_TYPES.join(',')}
                aria-label={t('dealerDashboard.profile.logo')}
                className="hidden"
                onChange={(e) => {
                  handleLogo(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="outline" className="rounded-full" disabled={busy} onClick={() => fileInput.current?.click()}>
                  {t(profile.dealerLogoUrl ? 'dealerDashboard.profile.changeLogo' : 'dealerDashboard.profile.uploadLogo')}
                </Button>
                {profile.dealerLogoUrl && (
                  <Button type="button" variant="ghost" className="rounded-full" disabled={busy} onClick={() => save({ dealerLogoUrl: '' })}>
                    {t('dealerDashboard.profile.removeLogo')}
                  </Button>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{t('dealerDashboard.profile.logoHint')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TEXT_FIELDS.map(([key, label, maxLength]) => (
              <div key={key} className="space-y-1.5">
                <Label htmlFor={key}>{t(`dealerDashboard.profile.${label}`)}</Label>
                <Input
                  id={key}
                  value={profile[key] ?? ''}
                  maxLength={maxLength}
                  required={key === 'dealerName'}
                  onChange={(e) => set(key, e.target.value)}
                />
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dealerDescription">{t('dealerDashboard.profile.about')}</Label>
            <Textarea
              id="dealerDescription"
              rows={5}
              maxLength={2000}
              value={profile.dealerDescription ?? ''}
              onChange={(e) => set('dealerDescription', e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" className="rounded-full bg-primary text-white hover:bg-primary/90" disabled={busy}>
              {t(busy ? 'dealerDashboard.profile.saving' : 'dealerDashboard.profile.save')}
            </Button>
            {status?.kind === 'saved' && <p role="status" className="text-sm text-green-700">{t('dealerDashboard.profile.saved')}</p>}
            {status?.kind === 'error' && <p role="alert" className="text-sm text-red-600">{status.message}</p>}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
