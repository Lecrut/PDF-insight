import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import { AppHeader } from '@/components/AppHeader/AppHeader'
import { AnalysisContainer } from '@/containers/AnalysisContainer'
import { HistoryContainer } from '@/containers/HistoryContainer'
import { UploadContainer } from '@/containers/UploadContainer'

/** Page layout. State lives in Zustand stores, wired up by the containers. */
function App() {
  return (
    <Container component="main" maxWidth="lg" sx={{ py: { xs: 3, sm: 5 }, px: { xs: 2, sm: 3 } }}>
      <AppHeader />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
          <Stack spacing={3}>
            <UploadContainer />
            <HistoryContainer />
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 7, lg: 8 }}>
          <AnalysisContainer />
        </Grid>
      </Grid>
    </Container>
  )
}

export default App
