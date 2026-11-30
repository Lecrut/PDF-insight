/** Prevents document text from opening/closing the <document> or <metadata> wrappers. */
export function neutralizeTags(text: string): string {
  return text.replace(/<\/?\s*(document|metadata)\b[^>]*>/gi, (tag) =>
    tag.replace(/</g, '‹').replace(/>/g, '›'),
  )
}
