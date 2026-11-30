import { notConfiguredError } from './apiErrors'

/** Builds the /analyze URL from VITE_API_URL (read at call time, so tests can stub it). */
export function getAnalyzeUrl(): string {
  const base = import.meta.env.VITE_API_URL?.trim()
  if (!base) throw notConfiguredError()
  return `${base.replace(/\/+$/, '')}/analyze`
}
