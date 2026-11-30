import { getDocument } from 'pdfjs-dist'
import './pdfWorker'
import { MESSAGES } from '@/constants/messages'
import { PdfExtractionError } from '@/lib/errors/PdfExtractionError'
import type { PdfTextResult } from '@/types/pdf'
import { textContentToString } from './textContentToString'
import { toExtractionError } from './toExtractionError'

/** Extracts the text layer (pages separated by blank lines) and the page count. */
export async function extractPdfText(file: File): Promise<PdfTextResult> {
  const loadingTask = getDocument({ data: new Uint8Array(await file.arrayBuffer()) })
  try {
    const pdf = await loadingTask.promise
    const pageTexts: string[] = []
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber)
      pageTexts.push(textContentToString(await page.getTextContent()))
      page.cleanup()
    }

    const text = pageTexts.filter(Boolean).join('\n\n')
    if (!text) throw new PdfExtractionError(MESSAGES.pdfNoText)
    return { text, pages: pdf.numPages }
  } catch (error) {
    throw toExtractionError(error)
  } finally {
    await loadingTask.destroy()
  }
}
