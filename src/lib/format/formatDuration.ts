import { LOCALE } from '@/constants/locale'

/** Formats a duration for display: "7,4 s" below a minute, "1 min 05 s" above. */
export function formatDuration(ms: number): string {
  const seconds = Math.max(0, ms) / 1000
  if (seconds < 60) {
    const value = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 1 }).format(seconds)
    return `${value} s`
  }
  const minutes = Math.floor(seconds / 60)
  const rest = Math.round(seconds % 60)
  return `${minutes} min ${String(rest).padStart(2, '0')} s`
}
