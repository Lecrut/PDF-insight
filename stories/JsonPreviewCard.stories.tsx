import type { Meta, StoryObj } from '@storybook/react-vite'
import { JsonPreviewCard } from '@/components/JsonPreviewCard/JsonPreviewCard'
import { analysisFixture } from '../tests/fixtures/analysisFixture'

const meta = {
  title: 'Komponenty/JsonPreviewCard',
  component: JsonPreviewCard,
  args: { analysis: analysisFixture },
} satisfies Meta<typeof JsonPreviewCard>

export default meta

export const Domyslny: StoryObj<typeof meta> = {}
