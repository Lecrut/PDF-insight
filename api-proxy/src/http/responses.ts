import type { ErrorBody, ErrorCode } from '../types/http'

export function jsonResponse(status: number, body: unknown, headers: HeadersInit = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
  })
}

export function errorResponse(
  status: number,
  code: ErrorCode,
  message: string,
  headers: HeadersInit = {},
): Response {
  const body: ErrorBody = { error: { code, message } }
  return jsonResponse(status, body, headers)
}
