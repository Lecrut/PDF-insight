import CircularProgress from '@mui/material/CircularProgress'
import LinearProgress from '@mui/material/LinearProgress'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { progressPercent } from '@/helpers/progressPercent'
import type { LoadingStateProps } from '@/types/components/statusStates'

export function LoadingState({ title, description, progress }: LoadingStateProps) {
  const percent = progress ? progressPercent(progress) : undefined

  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 } }}>
      <Stack spacing={2} role="status" aria-live="polite" sx={{ alignItems: 'center' }}>
        <CircularProgress aria-hidden />
        <Typography variant="h3" component="p" sx={{ textAlign: 'center' }}>
          {title}
        </Typography>
        {description && (
          <Typography color="text.secondary" sx={{ textAlign: 'center' }}>
            {description}
          </Typography>
        )}
        {progress && (
          <LinearProgress
            variant="determinate"
            value={percent}
            sx={{ width: '100%', maxWidth: 360 }}
            aria-label={`Postęp: krok ${progress.current} z ${progress.total}`}
          />
        )}
      </Stack>
    </Paper>
  )
}
