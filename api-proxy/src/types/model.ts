import type { AnalyzeRequest } from './request'

/** Provider-agnostic model reply: normalized stop reason + raw text. */
export type ModelReply = { stopReason: string | null; text: string }

export type CallModel = (input: AnalyzeRequest) => Promise<ModelReply>
