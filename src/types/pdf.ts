export type PdfValidationResult = { ok: true } | { ok: false; error: string }

export type PdfTextResult = {
  text: string
  pages: number
}
