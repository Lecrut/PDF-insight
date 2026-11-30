import { ANALYZE_PATH, RATE_LIMIT_REQUESTS, RATE_LIMIT_WINDOW_MS } from './constants'
import { handleAnalyze } from './handlers/handleAnalyze'
import { corsHeaders, isOriginAllowed, parseAllowedOrigins } from './http/cors'
import { errorResponse } from './http/responses'
import { createRateLimiter } from './security/createRateLimiter'
import type { Env } from './types/env'

const rateLimiter = createRateLimiter(RATE_LIMIT_REQUESTS, RATE_LIMIT_WINDOW_MS)

/** Router: CORS allowlist -> route -> method -> rate limit -> handler. */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin')
    if (!isOriginAllowed(origin, parseAllowedOrigins(env.ALLOWED_ORIGIN))) {
      return errorResponse(403, 'ORIGIN_NOT_ALLOWED', 'Origin not allowed.')
    }
    const cors = corsHeaders(origin)

    if (new URL(request.url).pathname !== ANALYZE_PATH) {
      return errorResponse(404, 'NOT_FOUND', 'Not found.', cors)
    }
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors })
    }
    if (request.method !== 'POST') {
      return errorResponse(405, 'METHOD_NOT_ALLOWED', 'Use POST.', {
        ...cors,
        Allow: 'POST, OPTIONS',
      })
    }

    const clientIp = request.headers.get('CF-Connecting-IP') ?? 'unknown'
    if (!rateLimiter.tryConsume(clientIp)) {
      return errorResponse(429, 'RATE_LIMITED', 'Too many requests.', {
        ...cors,
        'Retry-After': String(RATE_LIMIT_WINDOW_MS / 1000),
      })
    }

    return handleAnalyze(request, env, cors)
  },
} satisfies ExportedHandler<Env>
