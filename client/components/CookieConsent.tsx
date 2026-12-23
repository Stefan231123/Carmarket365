import { useState, useEffect } from "react";
import apolloClient from "@/lib/apollo-client";
import { useTranslation } from "@/hooks/useTranslation";
import { UPDATE_COOKIE_CONSENT } from "@/lib/graphql/operations";

const COOKIE_CONSENT_KEY = "carmarket365_cookie_consent";
export const COOKIE_CONSENT_EVENT = "cm365:cookie-consent";
const OPEN_SETTINGS_EVENT = "cm365:open-cookie-settings";

/** Show the cookie banner again so the visitor can change or withdraw their choice. */
export function openCookieSettings() {
  try { window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT)); } catch {}
}

export function hasAnsweredCookieConsent(): boolean {
  try {
    return localStorage.getItem(COOKIE_CONSENT_KEY) !== null;
  } catch {
    return true; // storage blocked: the banner can't persist either, don't hold other UI back
  }
}

function announceConsent() {
  try { window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT)); } catch {}
}

export function hasAnalyticsConsent(): boolean {
  try {
    return localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

export function CookieConsent() {
  const { t, isTranslationReady } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!consent) {
        const timer = setTimeout(() => setIsVisible(true), 500);
        return () => clearTimeout(timer);
      }
    } catch {
      // localStorage might be blocked in some browsers
    }
  }, []);

  useEffect(() => {
    const open = () => setIsVisible(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  const syncConsentToBackend = (accepted: boolean) => {
    apolloClient.mutate({
      mutation: UPDATE_COOKIE_CONSENT,
      variables: { accepted },
    }).catch(() => { /* not logged in — no-op */ });
  };

  const handleAccept = () => {
    try { localStorage.setItem(COOKIE_CONSENT_KEY, "accepted"); } catch {}
    syncConsentToBackend(true);
    setIsVisible(false);
    announceConsent();
  };

  const handleDecline = () => {
    try { localStorage.setItem(COOKIE_CONSENT_KEY, "declined"); } catch {}
    syncConsentToBackend(false);
    setIsVisible(false);
    announceConsent();
  };

  // Waiting for the translations avoids a flash of English before the banner settles.
  if (!isVisible || !isTranslationReady) return null;

  return (
    <div role="region" aria-label={t('cookieBanner.title')} style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 99999,
      padding: '16px',
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: '#ffffff',
        border: '1px solid #e4e4e7',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
        padding: '20px 24px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '16px',
      }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <p style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px', color: '#071A36' }}>
            🍪 {t('cookieBanner.title')}
          </p>
          <p style={{ fontSize: '12px', color: '#52525b' }}>
            {t('cookieBanner.body')}{' '}
            <a href="/cookie-policy" style={{ textDecoration: 'underline', color: '#0A5FE0' }}>{t('cookieBanner.learnMore')}</a>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
          <button
            onClick={handleDecline}
            style={{
              padding: '8px 16px',
              fontSize: '12px',
              borderRadius: '9999px',
              border: '1px solid #e4e4e7',
              background: '#ffffff',
              cursor: 'pointer',
            }}
          >
            {t('cookieBanner.decline')}
          </button>
          <button
            onClick={handleAccept}
            style={{
              padding: '8px 16px',
              fontSize: '12px',
              borderRadius: '9999px',
              border: 'none',
              background: '#0A5FE0',
              color: '#ffffff',
              cursor: 'pointer',
            }}
          >
            {t('cookieBanner.accept')}
          </button>
        </div>
      </div>
    </div>
  );
}
