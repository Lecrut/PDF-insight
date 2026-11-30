// Shared with api-proxy: use relative imports only (no "@/" alias) in this file.
/** Counts sentences using the platform sentence segmenter (handles abbreviations like "np."). */
export function countSentences(text: string): number {
  const segmenter = new Intl.Segmenter(undefined, { granularity: 'sentence' })
  return [...segmenter.segment(text)].filter((s) => s.segment.trim().length > 0).length
}
