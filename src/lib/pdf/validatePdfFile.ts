import { MESSAGES } from '@/constants/messages'
import { ALLOWED_PDF_MIME_TYPES, MAX_PDF_SIZE_BYTES } from '@/constants/pdf'
import type { PdfValidationResult } from '@/types/pdf'

/** Validates that the file looks like a PDF (extension + MIME) and fits the size limit. */
export function validatePdfFile(file: File): PdfValidationResult {
  if (!file.name.toLowerCase().endsWith('.pdf') || !ALLOWED_PDF_MIME_TYPES.has(file.type)) {
    return { ok: false, error: MESSAGES.pdfInvalidFormat }
  }
  if (file.size === 0) {
    return { ok: false, error: MESSAGES.pdfEmpty }
  }
  if (file.size > MAX_PDF_SIZE_BYTES) {
    return { ok: false, error: MESSAGES.pdfTooLarge }
  }
  return { ok: true }
}
