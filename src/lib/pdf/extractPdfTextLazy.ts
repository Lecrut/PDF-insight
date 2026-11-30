import type { PdfTextResult } from '@/types/pdf'

/** Loads pdf.js on first use (keeps it out of the initial bundle) and extracts text. */
export async function extractPdfTextLazy(file: File): Promise<PdfTextResult> {
  const { extractPdfText } = await import('./extractPdfText')
  return extractPdfText(file)
}
