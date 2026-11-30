import Box from '@mui/material/Box'
import { FOCUS_RING_COLOR } from '@/theme/palette'
import type { TabPanelProps } from '@/types/components/analysisSummaryCard'

/** ARIA tab panel linked to its tab; focusable so keyboard users can scroll its content. */
export function TabPanel({ id, labelledBy, children }: TabPanelProps) {
  return (
    <Box
      role="tabpanel"
      id={id}
      aria-labelledby={labelledBy}
      tabIndex={0}
      sx={{
        pt: 3,
        borderRadius: 1,
        '&:focus-visible': { outline: `3px solid ${FOCUS_RING_COLOR}`, outlineOffset: 4 },
      }}
    >
      {children}
    </Box>
  )
}
