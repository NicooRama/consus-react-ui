import type { Meta, StoryObj } from '@storybook/react-vite'

import { Stat } from './Stat'

const meta: Meta<typeof Stat> = {
  title: 'Patrones/Stat',
  component: Stat,
  args: { label: 'Total', value: '$48.320' },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ConAclaracion: Story = { args: { hint: 'Precio mas bajo de cada uno' } }
export const AlaDerecha: Story = { args: { align: 'end', size: 'xlg' } }
export const ConIntent: Story = { args: { intent: 'success', hint: 'Ahorras $4.120 vs. Jumbo' } }

export const Escalas: Story = {
  render: () => (
    <div className="flex items-end gap-x1">
      <Stat label="Chico" value="$48.320" size="sm" />
      <Stat label="Normal" value="$48.320" size="lg" />
      <Stat label="Grande" value="$48.320" size="xlg" />
    </div>
  ),
}
