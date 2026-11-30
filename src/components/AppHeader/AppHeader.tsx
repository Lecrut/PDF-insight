import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export function AppHeader() {
  return (
    <Stack component="header" spacing={1} sx={{ mb: { xs: 3, sm: 4 } }}>
      <Typography variant="h1">PDF Insight</Typography>
      <Typography color="text.secondary">
        Wgraj plik PDF, aby otrzymać krótkie podsumowanie i ustrukturyzowane dane JSON.
      </Typography>
    </Stack>
  )
}
