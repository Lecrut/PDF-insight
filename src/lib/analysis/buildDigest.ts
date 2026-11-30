import type { Analysis } from '@/types/analysis'

/** Text sent to the API in the final "digest" step: partial summaries and key points. */
export function buildDigest(partials: Analysis[]): string {
  return partials
    .map((p, i) =>
      [
        `Część ${i + 1} z ${partials.length}`,
        `Tytuł: ${p.document.title ?? 'brak'}`,
        `Data: ${p.document.date ?? 'brak'}`,
        `Podsumowanie: ${p.summary}`,
        `Kluczowe punkty:\n${p.keyPoints.map((k) => `- ${k}`).join('\n')}`,
      ].join('\n'),
    )
    .join('\n\n')
}
