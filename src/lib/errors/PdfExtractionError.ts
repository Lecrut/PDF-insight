import { UserFacingError } from './UserFacingError'

/** PDF extraction failure. Retrying the same file won't help. */
export class PdfExtractionError extends UserFacingError {
  constructor(message: string) {
    super(message, false)
    this.name = 'PdfExtractionError'
  }
}
