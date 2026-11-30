/** Error whose message is safe and meant to be shown to the user (in Polish). */
export class UserFacingError extends Error {
  /** Whether retrying the same operation may succeed. */
  readonly retryable: boolean

  constructor(message: string, retryable: boolean) {
    super(message)
    this.name = 'UserFacingError'
    this.retryable = retryable
  }
}
