/** Reads `error.code` from a proxy error body `{ error: { code, message } }`, if present. */
export async function readErrorCode(response: Response): Promise<string | undefined> {
  try {
    const body: unknown = await response.json()
    if (typeof body === 'object' && body !== null && 'error' in body) {
      const { error } = body
      if (typeof error === 'object' && error !== null && 'code' in error) {
        return typeof error.code === 'string' ? error.code : undefined
      }
    }
  } catch {
    // non-JSON error body – fall through
  }
  return undefined
}
