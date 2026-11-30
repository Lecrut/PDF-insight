import { createTheme, responsiveFontSizes } from '@mui/material/styles'
import { FOCUS_RING_COLOR, palette } from './palette'
import { typography } from './typography'

const baseTheme = createTheme({
  palette,
  typography,
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: `3px solid ${FOCUS_RING_COLOR}`, outlineOffset: 2 },
        },
      },
    },
  },
})

export const theme = responsiveFontSizes(baseTheme)
