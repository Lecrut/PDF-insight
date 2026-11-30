import type { ApiErrorCode, ApiErrorMessage } from '@/types/api'

/** Polish messages for error codes returned by the API proxy. */
export const API_ERROR_MESSAGES: Record<ApiErrorCode, ApiErrorMessage> = {
  ORIGIN_NOT_ALLOWED: { message: 'Ta domena nie ma dostępu do API analizy.', retryable: false },
  INVALID_REQUEST: { message: 'Nieprawidłowe dane wysłane do analizy.', retryable: false },
  PAYLOAD_TOO_LARGE: {
    message: 'Fragment dokumentu jest zbyt duży do analizy.',
    retryable: false,
  },
  RATE_LIMITED: {
    message: 'Wysłano zbyt wiele zapytań. Odczekaj minutę i spróbuj ponownie.',
    retryable: true,
  },
  LLM_REFUSED: { message: 'Model AI odmówił analizy tego dokumentu.', retryable: false },
  LLM_INVALID_OUTPUT: {
    message: 'Model AI zwrócił niepoprawne dane. Spróbuj ponownie.',
    retryable: true,
  },
  LLM_UNAVAILABLE: {
    message: 'Usługa AI jest chwilowo niedostępna. Spróbuj ponownie za chwilę.',
    retryable: true,
  },
  SERVER_MISCONFIGURED: {
    message: 'Serwer analizy jest błędnie skonfigurowany (brak lub nieprawidłowy klucz API).',
    retryable: false,
  },
}
