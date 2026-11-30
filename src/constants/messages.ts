/** User-facing messages (Polish) shared across modules. */
export const MESSAGES = {
  unexpected: 'Wystąpił nieoczekiwany błąd. Spróbuj ponownie.',
  pdfInvalidFormat: 'Nieobsługiwany format pliku. Wybierz plik PDF.',
  pdfEmpty: 'Plik jest pusty.',
  pdfTooLarge: 'Plik jest za duży. Maksymalny rozmiar to 10 MB.',
  pdfPassword: 'Plik PDF jest zabezpieczony hasłem i nie może zostać odczytany.',
  pdfCorrupted: 'Plik PDF jest uszkodzony lub nieprawidłowy.',
  pdfUnreadable: 'Nie udało się odczytać pliku PDF.',
  pdfNoText:
    'Plik PDF nie zawiera warstwy tekstowej (np. jest skanem). Obsługiwane są tylko PDF-y z tekstem.',
  documentEmpty: 'Dokument nie zawiera tekstu do analizy.',
  documentTooLong: (maxChunks: number) =>
    `Dokument jest zbyt długi (ponad ${maxChunks} fragmentów tekstu). Podziel go na mniejsze pliki.`,
  apiNetwork: 'Brak połączenia z serwerem analizy. Sprawdź internet i spróbuj ponownie.',
  apiInvalidResponse: 'Serwer zwrócił dane niezgodne z oczekiwanym formatem.',
  apiNotConfigured: 'Brak konfiguracji adresu API (VITE_API_URL).',
  apiHttp: (status: number) => `Błąd serwera analizy (HTTP ${status}). Spróbuj ponownie.`,
} as const
