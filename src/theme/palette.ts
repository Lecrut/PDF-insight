import type { PaletteOptions } from '@mui/material/styles'

/** Colors chosen for WCAG AA contrast (>= 4.5:1) against white and for white text on fills. */
export const palette: PaletteOptions = {
  mode: 'light',
  primary: { main: '#1a4fa0', contrastText: '#ffffff' }, // ~8.0:1 on white
  secondary: { main: '#6a1b9a', contrastText: '#ffffff' }, // ~9.1:1 on white
  error: { main: '#b3261e', contrastText: '#ffffff' }, // ~6.5:1 on white
  success: { main: '#1e6b34', contrastText: '#ffffff' }, // ~6.6:1 on white
  warning: { main: '#8a5300', contrastText: '#ffffff' }, // ~5.6:1 on white
  background: { default: '#f5f7fa', paper: '#ffffff' },
  text: { primary: '#1c1f24', secondary: '#4a5160' }, // ~16:1 / ~8:1
}

/** High-visibility focus ring color (keyboard navigation). */
export const FOCUS_RING_COLOR = '#ffb300'

/** Code block colors (JSON preview). */
export const CODE_BLOCK_COLORS = { background: '#1c1f24', text: '#e8eaed' } as const
