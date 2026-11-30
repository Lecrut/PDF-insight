/** Worker bindings: secrets (wrangler secret put) and vars (wrangler.toml). */
export type Env = {
  /** Google Gemini API key – secret, never committed. */
  GEMINI_API_KEY: string
  /** Comma-separated list of allowed origins, e.g. "https://user.github.io". */
  ALLOWED_ORIGIN: string
  /** Optional model override (default: gemini-3.5-flash-lite). */
  MODEL?: string
}
