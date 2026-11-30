import { LOCALE } from '@/constants/locale'

/** Formats an ISO 8601 date (YYYY-MM-DD or date-time); falls back to the raw value. */
export function formatDate(iso: string): string {
  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(iso)
  const date = new Date(dateOnly ? `${iso}T00:00:00` : iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat(LOCALE, {
    dateStyle: 'long',
    ...(dateOnly ? {} : { timeStyle: 'short' }),
  }).format(date)
}
