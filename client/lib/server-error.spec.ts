import { describe, expect, it } from 'vitest';
import { describeServerError } from './server-error';
import { mkTranslations as mk } from '../../shared/translations/mk';
import { sqTranslations as sq } from '../../shared/translations/sq';
import { enTranslations as en } from '../../shared/translations/en';

const key = (k: string) => k;

describe('describeServerError', () => {
  it.each([
    ['Invalid credentials', 'invalidCredentials'],
    ['ThrottlerException: Too Many Requests', 'tooManyAttempts'],
    ['Too many failed attempts. Try again in 15 minutes or reset your password.', 'tooManyAttempts'],
    ['This account has been suspended. Contact info@carmarket365.com.', 'accountSuspended'],
    ['User with this email already exists', 'emailExists'],
    ['Invalid or expired reset token', 'resetLinkExpired'],
    ['CAPTCHA verification failed', 'captcha'],
    ['Failed to fetch', 'offline'],
    ['Something nobody planned for', 'unknown'],
  ])('%s', (message, expected) => {
    expect(describeServerError(new Error(message), key)).toBe(`serverErrors.${expected}`);
  });

  it('has every text in all three languages', () => {
    const keys = Object.keys((en as any).serverErrors).sort();
    expect(Object.keys((mk as any).serverErrors).sort()).toEqual(keys);
    expect(Object.keys((sq as any).serverErrors).sort()).toEqual(keys);
  });
});
