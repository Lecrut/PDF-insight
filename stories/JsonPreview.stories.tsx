import type { Meta, StoryObj } from '@storybook/react-vite'
import { JsonPreview } from '@/components/JsonPreview/JsonPreview'
import { analysisFixture } from '../tests/fixtures/analysisFixture'

const meta = {
  title: 'Komponenty/JsonPreview',
  component: JsonPreview,
  args: { analysis: analysisFixture },
} satisfies Meta<typeof JsonPreview>

export default meta

export const Domyslny: StoryObj<typeof meta> = {}
