/**
 * Formats an ISO date string (YYYY-MM-DD) safely in local time so it never shifts
 * backward by one day in negative UTC offsets (like UTC-3 in Brazil).
 */
export function formatDisplayDate(isoDate: string, locale: string): string {
  if (!isoDate) return '';
  const clean = isoDate.trim();
  const match = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return clean;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12, 0, 0);
  if (Number.isNaN(date.getTime())) return clean;
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
