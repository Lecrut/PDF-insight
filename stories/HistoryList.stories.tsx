import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { HistoryList } from '@/components/HistoryList/HistoryList'
import { analysisFixture } from '../tests/fixtures/analysisFixture'

const entries = [
  { id: '1', createdAt: '2024-05-02T09:15:00.000Z', analysis: analysisFixture },
  {
    id: '2',
    createdAt: '2024-04-28T14:40:00.000Z',
    analysis: {
      ...analysisFixture,
      document: {
        ...analysisFixture.document,
        title: null,
        fileName: 'faktura-04.pdf',
        type: 'faktura' as const,
      },
    },
  },
]

const meta = {
  title: 'Komponenty/HistoryList',
  component: HistoryList,
  args: { entries, onSelect: fn(), onClear: fn() },
} satisfies Meta<typeof HistoryList>

export default meta
type Story = StoryObj<typeof meta>

export const ZWpisami: Story = {}

export const ZaznaczonyWpis: Story = { args: { selectedId: '1' } }

export const Pusta: Story = { args: { entries: [] } }
