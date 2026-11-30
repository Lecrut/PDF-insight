import { describe, expect, it } from 'vitest'
import { MESSAGES } from '@/constants/messages'
import { MAX_PDF_SIZE_BYTES } from '@/constants/pdf'
import { validatePdfFile } from '@/lib/pdf/validatePdfFile'

function makeFile(name: string, type: string, size = 1024): File {
  return new File([new Uint8Array(size)], name, { type })
}

describe('validatePdfFile', () => {
  it('akceptuje poprawny plik PDF', () => {
    expect(validatePdfFile(makeFile('raport.pdf', 'application/pdf'))).toEqual({ ok: true })
  })

  it('akceptuje rozszerzenie wielkimi literami', () => {
    expect(validatePdfFile(makeFile('RAPORT.PDF', 'application/pdf')).ok).toBe(true)
  })

  it('akceptuje application/x-pdf oraz pusty MIME', () => {
    expect(validatePdfFile(makeFile('a.pdf', 'application/x-pdf')).ok).toBe(true)
    expect(validatePdfFile(makeFile('a.pdf', '')).ok).toBe(true)
  })

  it('akceptuje plik o rozmiarze dokładnie 10 MB', () => {
    expect(validatePdfFile(makeFile('a.pdf', 'application/pdf', MAX_PDF_SIZE_BYTES)).ok).toBe(true)
  })

  it.each([
    ['dokument.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    ['obraz.png', 'image/png'],
    ['bez-rozszerzenia', 'application/pdf'],
    ['udawany.pdf', 'text/plain'],
    ['pdf.exe', 'application/pdf'],
  ])('odrzuca plik %s (%s)', (name, type) => {
    expect(validatePdfFile(makeFile(name, type))).toEqual({
      ok: false,
      error: MESSAGES.pdfInvalidFormat,
    })
  })

  it('odrzuca pusty plik', () => {
    expect(validatePdfFile(makeFile('a.pdf', 'application/pdf', 0))).toEqual({
      ok: false,
      error: MESSAGES.pdfEmpty,
    })
  })

  it('odrzuca plik większy niż 10 MB', () => {
    expect(validatePdfFile(makeFile('a.pdf', 'application/pdf', MAX_PDF_SIZE_BYTES + 1))).toEqual({
      ok: false,
      error: MESSAGES.pdfTooLarge,
    })
  })
})
