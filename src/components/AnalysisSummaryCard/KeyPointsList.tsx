import Typography from '@mui/material/Typography'
import type { KeyPointsListProps } from '@/types/components/analysisSummaryCard'

export function KeyPointsList({ points }: KeyPointsListProps) {
  return (
    <Typography component="ul" sx={{ pl: 3, my: 0, '& li + li': { mt: 0.75 } }}>
      {points.map((point, i) => (
        <li key={`${i}-${point}`}>{point}</li>
      ))}
    </Typography>
  )
}
