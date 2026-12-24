// Dates on screen follow the site language, not the browser's, so a Macedonian
// or Albanian page never shows English month names or AM/PM.
const pad = (n: number) => String(n).padStart(2, '0');

export function formatDate(value: string | Date, language: string): string {
  const date = new Date(value);
  if (language === 'en') return date.toLocaleDateString('en-GB');
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
}

export function formatDateTime(value: string | Date, language: string): string {
  const date = new Date(value);
  return `${formatDate(date, language)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Label for a message: the time today, otherwise the date. */
export function formatMessageTime(value: string | Date, language: string, now = new Date()): string {
  const date = new Date(value);
  return date.toDateString() === now.toDateString()
    ? `${pad(date.getHours())}:${pad(date.getMinutes())}`
    : formatDate(date, language);
}
