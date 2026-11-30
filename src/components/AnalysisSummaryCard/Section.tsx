import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { SectionProps } from '@/types/components/analysisSummaryCard'

/** Titled block used inside the analysis card. */
export function Section({ title, children }: SectionProps) {
  return (
    <Box component="section" sx={{ '& + &': { mt: 3 } }}>
      <Typography variant="h3" component="h3" gutterBottom>
        {title}
      </Typography>
      {children}
    </Box>
  )
}
