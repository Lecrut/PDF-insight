import type { AnalyzeRequest } from '../types/request'

/** Tells the model whether it sees a full document, one chunk or a digest of chunks. */
export function kindInstruction(input: AnalyzeRequest): string {
  if (input.kind === 'part' && input.part) {
    return `This is part ${input.part.index} of ${input.part.total} of a longer document. Analyze only this part.`
  }
  if (input.kind === 'digest') {
    return 'The document text below is a digest of partial analyses of consecutive parts of one long document. Produce the analysis of the whole document based on it.'
  }
  return 'The document text below is the full document.'
}
