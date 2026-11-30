import type { TextContent } from 'pdfjs-dist/types/src/display/api'

/** Joins pdf.js text items into plain text, keeping line breaks. */
export function textContentToString(content: TextContent): string {
  return content.items
    .map((item) => ('str' in item ? item.str + (item.hasEOL ? '\n' : '') : ''))
    .join('')
    .replace(/[ \t]+/g, ' ')
    .trim()
}
