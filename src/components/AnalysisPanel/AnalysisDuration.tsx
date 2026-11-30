import Chip from '@mui/material/Chip'
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined'
import { durationStatus } from '@/helpers/durationStatus'
import type { AnalysisDurationProps } from '@/types/components/analysisPanel'

/** Shows how long the analysis took (green when within the 30 s target). */
export function AnalysisDuration({ durationMs }: AnalysisDurationProps) {
  const { label, withinTarget } = durationStatus(durationMs)
  return (
    <Chip
      icon={<TimerOutlinedIcon />}
      label={label}
      color={withinTarget ? 'success' : 'warning'}
      variant="outlined"
      sx={{ alignSelf: 'flex-start', fontWeight: 600 }}
    />
  )
}
