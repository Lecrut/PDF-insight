import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'
import Button from '@mui/material/Button'
import RefreshIcon from '@mui/icons-material/Refresh'
import type { ErrorStateProps } from '@/types/components/statusStates'

export function ErrorState({
  message,
  title = 'Nie udało się przeanalizować dokumentu',
  onRetry,
}: ErrorStateProps) {
  return (
    <Alert
      severity="error"
      role="alert"
      sx={{ alignItems: 'flex-start', '& .MuiAlert-action': { pt: 0.5 } }}
      action={
        onRetry && (
          <Button
            color="inherit"
            variant="outlined"
            size="small"
            startIcon={<RefreshIcon />}
            onClick={onRetry}
          >
            Spróbuj ponownie
          </Button>
        )
      }
    >
      <AlertTitle>{title}</AlertTitle>
      {message}
    </Alert>
  )
}
