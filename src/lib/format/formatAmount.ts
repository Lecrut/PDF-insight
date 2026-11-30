import { LOCALE } from '@/constants/locale'

/** Formats an amount with its ISO 4217 currency, e.g. "125 000,00 zł". */
export function formatAmount(value: number, currency: string): string {
  try {
    return new Intl.NumberFormat(LOCALE, { style: 'currency', currency }).format(value)
  } catch {
    return `${new Intl.NumberFormat(LOCALE).format(value)} ${currency}`
  }
}
