import type { ErrorCode } from '../types/http'

/** Error carrying an HTTP status and a stable code for the client. */
export class HttpError extends Error {
  readonly status: number
  readonly code: ErrorCode

  constructor(status: number, code: ErrorCode, message: string) {
    super(message)
    this.name = 'HttpError'
    this.status = status
    this.code = code
  }
}
