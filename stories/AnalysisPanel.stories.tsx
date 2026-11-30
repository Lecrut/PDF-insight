import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { AnalysisPanel } from '@/components/AnalysisPanel/AnalysisPanel'
import { analysisFixture } from '../tests/fixtures/analysisFixture'

const meta = {
  title: 'Komponenty/AnalysisPanel',
  component: AnalysisPanel,
  args: { onRetry: fn(), state: { status: 'idle' } },
} satisfies Meta<typeof AnalysisPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Pusty: Story = {}

export const OdczytPdf: Story = {
  args: { state: { status: 'extracting', fileName: 'umowa-dostawy-2024.pdf' } },
}

export const AnalizaDlugiegoDokumentu: Story = {
  args: {
    state: { status: 'analyzing', fileName: 'raport.pdf', progress: { current: 2, total: 4 } },
  },
}

export const Blad: Story = {
  args: {
    state: {
      status: 'error',
      message: 'Usługa AI jest chwilowo niedostępna. Spróbuj ponownie za chwilę.',
      retryable: true,
    },
  },
}

/** Result with the analysis time badge (within the 30 s target). */
export const WynikZCzasem: Story = {
  args: { state: { status: 'success', analysis: analysisFixture, durationMs: 7400 } },
}

/** Result slower than the 30 s target – badge in warning color. */
export const WynikPonad30s: Story = {
  args: { state: { status: 'success', analysis: analysisFixture, durationMs: 41_500 } },
}

/** Result opened from history – no time badge. */
export const WynikZHistorii: Story = {
  args: { state: { status: 'success', analysis: analysisFixture, durationMs: null } },
}
