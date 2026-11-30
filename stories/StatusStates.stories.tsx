import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { EmptyState } from '@/components/StatusStates/EmptyState'
import { ErrorState } from '@/components/StatusStates/ErrorState'
import { LoadingState } from '@/components/StatusStates/LoadingState'

const meta = {
  title: 'Komponenty/StatusStates',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Ladowanie: Story = {
  render: () => (
    <LoadingState
      title="Analiza AI w toku…"
      description="To może potrwać do kilkudziesięciu sekund."
    />
  ),
}

export const LadowanieZPostepem: Story = {
  render: () => (
    <LoadingState
      title="Analiza AI w toku…"
      description="Długi dokument – krok 2 z 4"
      progress={{ current: 2, total: 4 }}
    />
  ),
}

export const Pusty: Story = {
  render: () => <EmptyState />,
}

export const BladZPonowieniem: Story = {
  render: () => (
    <ErrorState
      message="Usługa AI jest chwilowo niedostępna. Spróbuj ponownie za chwilę."
      onRetry={fn()}
    />
  ),
}

export const BladBezPonowienia: Story = {
  render: () => <ErrorState message="Plik PDF nie zawiera warstwy tekstowej (np. jest skanem)." />,
}
