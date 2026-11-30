import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { PdfDropzone } from '@/components/PdfDropzone/PdfDropzone'

const meta = {
  title: 'Komponenty/PdfDropzone',
  component: PdfDropzone,
  args: { onFileSelect: fn() },
} satisfies Meta<typeof PdfDropzone>

export default meta
type Story = StoryObj<typeof meta>

export const Domyslny: Story = {}

export const Zablokowany: Story = { args: { disabled: true } }

export const ZBledem: Story = {
  args: { error: 'Nieobsługiwany format pliku. Wybierz plik PDF.' },
}

export const Mobile360: Story = {
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
}
