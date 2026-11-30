import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { SummaryPanelProps } from '@/types/components/analysisSummaryCard'
import { KeyPointsList } from './KeyPointsList'
import { Section } from './Section'

export function SummaryPanel({ summary, keyPoints }: SummaryPanelProps) {
  return (
    <Stack spacing={3}>
      <Typography sx={{ lineHeight: 1.7 }}>{summary}</Typography>
      <Section title="Kluczowe punkty">
        <KeyPointsList points={keyPoints} />
      </Section>
    </Stack>
  )
}
