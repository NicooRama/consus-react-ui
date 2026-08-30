import type { Meta, StoryObj } from '@storybook/react-vite'

import { Meter } from './Meter'

const meta: Meta<typeof Meter> = {
  title: 'Patrones/Meter',
  component: Meter,
  args: { label: 'Stock de cafe', value: 3, max: 5, valueText: '3 de 5 unidades' },
  decorators: [
    (Story) => (
      <div className="w-[240px]">
        <Story />
      </div>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Estados: Story = {
  name: 'Estados (el color nunca va solo)',
  render: () => (
    <div className="flex flex-col gap-md">
      {[
        { intent: 'danger' as const, value: 0, text: 'Sin stock' },
        { intent: 'warning' as const, value: 2, text: 'Poco' },
        { intent: 'success' as const, value: 5, text: 'Completo' },
      ].map((row) => (
        <div key={row.text} className="flex items-center gap-sm">
          <Meter label={'Stock: ' + row.text} value={row.value} max={5} intent={row.intent} />
          <span className="whitespace-nowrap text-xxs text-fg-subtle">{row.text}</span>
        </div>
      ))}
    </div>
  ),
}
