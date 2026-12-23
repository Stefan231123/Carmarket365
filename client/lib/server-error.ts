/** Server replies people can act on, and the translation that explains each one. */
const KNOWN: [RegExp, string][] = [
  [/invalid credentials/i, 'serverErrors.invalidCredentials'],
  [/too many/i, 'serverErrors.tooManyAttempts'],
  [/suspended/i, 'serverErrors.accountSuspended'],
  [/already exists/i, 'serverErrors.emailExists'],
  [/reset token/i, 'serverErrors.resetLinkExpired'],
  [/current password/i, 'serverErrors.wrongCurrentPassword'],
  [/captcha/i, 'serverErrors.captcha'],
  [/unauthori[sz]ed|authentication required/i, 'serverErrors.signInAgain'],
  [/failed to fetch|network|load failed/i, 'serverErrors.offline'],
];

/** Server messages are English; returns what to show in the visitor's language. */
export function describeServerError(
  error: unknown,
  t: (key: string) => string,
  fallback = 'serverErrors.unknown',
): string {
  const message = error instanceof Error ? error.message : String(error ?? '');
  const known = KNOWN.find(([pattern]) => pattern.test(message));
  return t(known ? known[1] : fallback);
}
