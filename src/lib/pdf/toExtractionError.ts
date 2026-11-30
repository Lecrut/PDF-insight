import { InvalidPDFException, PasswordException } from 'pdfjs-dist'
import { MESSAGES } from '@/constants/messages'
import { PdfExtractionError } from '@/lib/errors/PdfExtractionError'

/** Maps pdf.js errors to a user-facing extraction error. */
export function toExtractionError(error: unknown): PdfExtractionError {
  if (error instanceof PdfExtractionError) return error
  if (error instanceof PasswordException) return new PdfExtractionError(MESSAGES.pdfPassword)
  if (error instanceof InvalidPDFException) return new PdfExtractionError(MESSAGES.pdfCorrupted)
  return new PdfExtractionError(MESSAGES.pdfUnreadable)
}
