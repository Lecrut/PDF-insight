// Shared with api-proxy: use relative imports only (no "@/" alias) in this file.
import { z } from 'zod'

export const nonEmptyString = z.string().trim().min(1)

/** ISO 639-1: two lowercase letters, e.g. "pl", "en". */
export const languageCode = z.string().regex(/^[a-z]{2}$/, 'Oczekiwano kodu języka ISO 639-1')

/** ISO 4217: three uppercase letters, e.g. "PLN", "EUR". */
export const currencyCode = z.string().regex(/^[A-Z]{3}$/, 'Oczekiwano kodu waluty ISO 4217')

/** ISO 8601: calendar date (YYYY-MM-DD) or date-time with optional offset. */
export const isoDate = z.union([z.iso.date(), z.iso.datetime({ offset: true, local: true })], {
  error: 'Oczekiwano daty w formacie ISO 8601',
})
