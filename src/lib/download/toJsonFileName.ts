/** "Umowa 2024.pdf" -> "Umowa 2024-analiza.json" */
export function toJsonFileName(pdfFileName: string): string {
  const base = pdfFileName.replace(/\.pdf$/i, '').trim() || 'dokument'
  return `${base}-analiza.json`
}
