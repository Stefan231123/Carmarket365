import { BadRequestException } from '@nestjs/common';
import { User } from './user.entity';

export interface DealerProfileChanges {
  dealerName?: string;
  dealerAddress?: string;
  dealerCity?: string;
  dealerPhoneNumber?: string;
  dealerWebsite?: string;
  dealerDescription?: string;
  dealerLogoUrl?: string;
}

const MAX_LENGTH: Record<keyof DealerProfileChanges, number> = {
  dealerName: 100,
  dealerAddress: 200,
  dealerCity: 100,
  dealerPhoneNumber: 30,
  dealerWebsite: 300,
  dealerDescription: 2000,
  dealerLogoUrl: 500,
};

/** `www.example.com` -> `https://www.example.com`; anything but a web address is refused. */
function toWebsite(value: string): string {
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`;
  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    throw new BadRequestException('Website must be a valid web address');
  }
  if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) {
    throw new BadRequestException('Website must be a valid web address');
  }
  return withScheme;
}

/**
 * Turn submitted dealer fields into a database patch. A field left out is not
 * changed; an empty string clears it.
 *
 * @param isOwnUpload whether a URL points at an image this user uploaded
 */
export function dealerProfilePatch(
  changes: DealerProfileChanges,
  current: User,
  isOwnUpload: (url: string) => boolean,
): Partial<User> {
  const patch: Partial<User> = {};
  for (const key of Object.keys(MAX_LENGTH) as (keyof DealerProfileChanges)[]) {
    if (changes[key] === undefined || changes[key] === null) continue;
    const value = changes[key].trim();
    if (value.length > MAX_LENGTH[key]) {
      throw new BadRequestException(`${key} must be at most ${MAX_LENGTH[key]} characters`);
    }
    if (!value) {
      if (key === 'dealerName') throw new BadRequestException('Business name cannot be empty');
      patch[key] = null;
      continue;
    }
    if (key === 'dealerWebsite') {
      patch[key] = toWebsite(value);
    } else if (key === 'dealerLogoUrl') {
      // Only our own storage, so a profile cannot embed an image from elsewhere
      if (value !== current.dealerLogoUrl && !isOwnUpload(value)) {
        throw new BadRequestException('Logo must be an image uploaded to your account');
      }
      patch[key] = value;
    } else {
      patch[key] = value;
    }
  }
  return patch;
}
