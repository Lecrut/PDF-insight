import Box from '@mui/material/Box'
import { CODE_BLOCK_COLORS, FOCUS_RING_COLOR } from '@/theme/palette'
import type { JsonCodeBlockProps } from '@/types/components/jsonPreviewCard'

/** Pretty-printed JSON rendered as text (no dangerouslySetInnerHTML), keyboard-scrollable. */
export function JsonCodeBlock({ data, label }: JsonCodeBlockProps) {
  return (
    <Box
      component="pre"
      tabIndex={0}
      aria-label={label}
      sx={{
        m: 0,
        p: 2,
        maxHeight: 420,
        overflow: 'auto',
        borderRadius: 1,
        bgcolor: CODE_BLOCK_COLORS.background,
        color: CODE_BLOCK_COLORS.text,
        fontSize: '0.8125rem',
        lineHeight: 1.5,
        fontFamily: 'ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace',
        '&:focus-visible': { outline: `3px solid ${FOCUS_RING_COLOR}`, outlineOffset: 2 },
      }}
    >
      {JSON.stringify(data, null, 2)}
    </Box>
  )
}
