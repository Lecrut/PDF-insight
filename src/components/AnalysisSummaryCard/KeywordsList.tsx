import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import type { KeywordsListProps } from '@/types/components/analysisSummaryCard'
import { EmptyValue } from './EmptyValue'

export function KeywordsList({ keywords }: KeywordsListProps) {
  if (keywords.length === 0) return <EmptyValue />
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
      {keywords.map((keyword, i) => (
        <Chip key={`${i}-${keyword}`} label={keyword} size="small" />
      ))}
    </Stack>
  )
}
