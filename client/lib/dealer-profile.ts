/** Helpers for the public dealer page. */

/** Dealer fields that are safe to show publicly (never the account email or personal phone). */
export interface PublicDealerProfile {
  id: string;
  dealerName?: string | null;
  dealerDescription?: string | null;
  dealerAddress?: string | null;
  dealerCity?: string | null;
  dealerRegion?: string | null;
  dealerPostalCode?: string | null;
  dealerCountry?: string | null;
  dealerLogoUrl?: string | null;
  dealerPhoneNumber?: string | null;
  dealerWebsite?: string | null;
  dealerWorkingHours?: string[] | null;
  dealerServices?: string[] | null;
}

export type VehicleCategory = 'car' | 'motorcycle' | 'truck';

export function vehicleCategory(vehicleType?: string | null): VehicleCategory {
  if (vehicleType === 'MOTORCYCLE') return 'motorcycle';
  if (vehicleType === 'TRUCK') return 'truck';
  return 'car'; // the remaining types (SUV, van, sedan, ...) are all cars
}

export function dealerAddressLine(dealer: PublicDealerProfile): string {
  const parts: string[] = [];
  for (const value of [
    dealer.dealerAddress,
    dealer.dealerPostalCode,
    dealer.dealerCity,
    dealer.dealerRegion,
    dealer.dealerCountry,
  ]) {
    const part = value?.trim();
    // Sign-up folds street and postal code into dealerAddress, so skip repeats
    if (part && !parts.some((p) => p.split(', ').includes(part))) parts.push(part);
  }
  return parts.join(', ');
}

/** Link target for a dealer-typed website, or null if it is not a plain web address. */
export function websiteHref(website?: string | null): string | null {
  const value = website?.trim();
  if (!value) return null;
  const withScheme = /^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(withScheme);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}
