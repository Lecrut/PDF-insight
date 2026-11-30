import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined'
import type { EmptyStateProps } from '@/types/components/statusStates'

export function EmptyState({
  title = 'Brak analizy',
  description = 'Wgraj plik PDF, aby zobaczyć podsumowanie, kluczowe punkty i dane w formacie JSON.',
}: EmptyStateProps) {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 }, bgcolor: 'transparent' }}>
      <Stack spacing={1.5} sx={{ alignItems: 'center', textAlign: 'center' }}>
        <DescriptionOutlinedIcon sx={{ fontSize: 48, color: 'text.secondary' }} aria-hidden />
        <Typography variant="h3" component="p">
          {title}
        </Typography>
        <Typography color="text.secondary">{description}</Typography>
      </Stack>
    </Paper>
  )
}
