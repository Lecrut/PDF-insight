import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnalysisSummaryCard } from '@/components/AnalysisSummaryCard/AnalysisSummaryCard'
import { analysisFixture } from '../tests/fixtures/analysisFixture'

const meta = {
  title: 'Komponenty/AnalysisSummaryCard',
  component: AnalysisSummaryCard,
  args: { analysis: analysisFixture },
} satisfies Meta<typeof AnalysisSummaryCard>

export default meta
type Story = StoryObj<typeof meta>

export const Pelna: Story = {}

export const BrakujaceDane: Story = {
  args: {
    analysis: {
      ...analysisFixture,
      document: { ...analysisFixture.document, title: null, date: null, type: 'inne' },
      entities: { organizations: [], people: [], amounts: [], dates: [] },
      keywords: [],
    },
  },
}

export const DokumentAngielski: Story = {
  args: {
    analysis: {
      ...analysisFixture,
      document: {
        ...analysisFixture.document,
        fileName: 'invoice-0423.pdf',
        language: 'en',
        type: 'faktura',
        title: 'Invoice No. 0423',
      },
      summary:
        'The invoice covers consulting services delivered in April. The total amount due is 4,200 EUR. Payment is due within 14 days.',
      keyPoints: ['Consulting services in April', 'Total due: 4,200 EUR', 'Payment within 14 days'],
      entities: {
        organizations: ['Acme Consulting Ltd.'],
        people: [],
        amounts: [{ value: 4200, currency: 'EUR', context: 'Total amount due' }],
        dates: [{ date: '2024-05-14', context: 'Payment due date' }],
      },
      keywords: ['invoice', 'consulting'],
    },
  },
}
