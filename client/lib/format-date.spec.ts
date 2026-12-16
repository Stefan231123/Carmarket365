import { describe, expect, it } from 'vitest';
import { formatDate, formatDateTime } from './format-date';

describe('formatDate', () => {
  const value = new Date(2026, 0, 5, 18, 7);

  it.each(['mk', 'sq'])('writes day.month.year for %s', (language) => {
    expect(formatDate(value, language)).toBe('05.01.2026');
    expect(formatDateTime(value, language)).toBe('05.01.2026 18:07');
  });

  it('writes day/month/year for English', () => {
    expect(formatDate(value, 'en')).toBe('05/01/2026');
  });
});
