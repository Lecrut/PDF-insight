import type { Meta, StoryObj } from '@storybook/react-vite'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

function ThemePreview() {
  return (
    <Stack spacing={2}>
      <Typography variant="h1">Nagłówek H1</Typography>
      <Typography variant="h2">Nagłówek H2</Typography>
      <Typography variant="h3">Nagłówek H3</Typography>
      <Typography>Tekst podstawowy – czytelny kontrast WCAG AA.</Typography>
      <Typography color="text.secondary">Tekst drugorzędny.</Typography>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <Button variant="contained">Główny</Button>
        <Button variant="contained" color="secondary">
          Drugorzędny
        </Button>
        <Button variant="contained" color="error">
          Błąd
        </Button>
        <Button variant="outlined">Obrys</Button>
      </Stack>
    </Stack>
  )
}

const meta = {
  title: 'Fundamenty/Motyw',
  component: ThemePreview,
} satisfies Meta<typeof ThemePreview>

export default meta

export const Typografia: StoryObj<typeof meta> = {}
