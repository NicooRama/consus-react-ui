import type { Meta, StoryObj } from '@storybook/react-vite'

import { Kbd } from './Kbd'

const meta = {
  title: 'Átomos/Kbd',
  component: Kbd,
  args: { children: 'Ctrl+K' },
  argTypes: {
    children: {
      control: 'text',
      description: 'Se parte por «+» y cada tecla va en su propia cápsula. Probá «Ctrl+Shift+P».',
    },
  },
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const EnContexto: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <span className="flex items-center gap-sm text-xs text-fg-muted">
      Abrir la paleta de comandos
      <Kbd>⌘+K</Kbd>
    </span>
  ),
}
