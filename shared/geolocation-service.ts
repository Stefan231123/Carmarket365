import { COUNTRIES, CountryConfig } from './country-config';

export interface GeolocationResult {
  countryCode: string;
  country: string;
  region?: string;
  city?: string;
  ip?: string;
  confidence: number; // 0-1, how confident we are in the result
}

export interface GeolocationProvider {
  name: string;
  detect(): Promise<GeolocationResult | null>;
}

// Vercel edge function (api/geo.ts) that reads the x-vercel-ip-country header.
// No third-party service, no rate limit.
class EdgeGeoProvider implements GeolocationProvider {
  name = 'edge';

  async detect(): Promise<GeolocationResult | null> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const response = await fetch('/api/geo', { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!response.ok) return null;
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) return null; // dev server / SPA fallback
      const data = await response.json();
      const countryCode = typeof data?.countryCode === 'string' ? data.countryCode.toLowerCase() : '';
      if (!/^[a-z]{2}$/.test(countryCode)) return null;
      return { countryCode, country: countryCode.toUpperCase(), confidence: 0.9 };
    } catch (error) {
      console.warn('Edge geolocation failed:', error);
      return null;
    }
  }
}

// Browser-based timezone detection (backup method)
class TimezoneProvider implements GeolocationProvider {
  name = 'Timezone';

  async detect(): Promise<GeolocationResult | null> {
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const locale = navigator.language || navigator.languages[0] || 'en';
      
      // Map timezones and locales to our supported countries
      const countryMapping = this.getCountryFromTimezoneAndLocale(timezone, locale);
      
      if (countryMapping) {
        return {
          countryCode: countryMapping.code,
          country: countryMapping.name,
          confidence: 0.3, // Low confidence, timezone isn't very specific
        };
      }
    } catch (error) {
      console.warn('Timezone geolocation failed:', error);
    }
    
    return null;
  }

  private getCountryFromTimezoneAndLocale(timezone: string, locale: string): { code: string; name: string } | null {
    // Map common timezones and locales to our countries
    const mapping: Record<string, { code: string; name: string }> = {
      // Timezone patterns
      'Europe/Skopje': { code: 'mk', name: 'North Macedonia' },
      'Europe/Tirane': { code: 'al', name: 'Albania' },

      // Locale patterns
      'mk': { code: 'mk', name: 'North Macedonia' },
      'mk-MK': { code: 'mk', name: 'North Macedonia' },
      'sq': { code: 'al', name: 'Albania' },
      'sq-AL': { code: 'al', name: 'Albania' },
      'sq-XK': { code: 'xk', name: 'Kosovo' },
    };

    return mapping[timezone] || mapping[locale] || mapping[locale.split('-')[0]] || null;
  }
}

// Main geolocation service
export class GeolocationService {
  private providers: GeolocationProvider[] = [
    new TimezoneProvider(),
    new EdgeGeoProvider(),
  ];

  private cache: { result: GeolocationResult; timestamp: number } | null = null;
  private readonly CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours
  private readonly STORAGE_KEY = 'cm365_geo';

  private readStored(): { result: GeolocationResult; timestamp: number } | null {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(this.STORAGE_KEY) : null;
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  async detectCountry(): Promise<GeolocationResult | null> {
    // Check cache first (memory, then localStorage so we look up once per visitor per day)
    if (!this.cache) this.cache = this.readStored();
    if (this.cache && Date.now() - this.cache.timestamp < this.CACHE_DURATION) {
      return this.cache.result;
    }

    // Try providers in order of preference
    for (const provider of this.providers) {
      try {
        const result = await provider.detect();

        if (result && result.countryCode) {
          this.cache = { result, timestamp: Date.now() };
          try { localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.cache)); } catch { /* private mode */ }
          return result;
        }
      } catch (error) {
        console.warn(`Provider ${provider.name} failed:`, error);
        continue;
      }
    }

    console.warn('All geolocation providers failed');
    return null;
  }

  getSupportedCountryFromDetection(detection: GeolocationResult): CountryConfig | null {
    const countryCode = detection.countryCode.toLowerCase();
    
    // Direct match with our supported countries
    if (COUNTRIES[countryCode]) {
      return COUNTRIES[countryCode];
    }

    // Handle special cases and regional mappings
    const regionMapping: Record<string, string> = {
      'rs': 'mk', // Serbia -> North Macedonia (regional fallback)
      'bg': 'mk', // Bulgaria -> North Macedonia (regional fallback)
      'me': 'mk', // Montenegro -> North Macedonia (regional fallback)
    };

    const mappedCode = regionMapping[countryCode];
    if (mappedCode && COUNTRIES[mappedCode]) {
      return COUNTRIES[mappedCode];
    }

    return null;
  }

  async getRecommendedCountry(): Promise<CountryConfig | null> {
    const detection = await this.detectCountry();
    
    if (!detection) {
      return null;
    }

    return this.getSupportedCountryFromDetection(detection);
  }

  // Clear cache (useful for testing)
  clearCache(): void {
    this.cache = null;
    try { localStorage.removeItem(this.STORAGE_KEY); } catch { /* ignore */ }
  }
}

// Singleton instance
export const geolocationService = new GeolocationService();