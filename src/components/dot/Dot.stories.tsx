import type { Meta, StoryObj } from '@storybook/react-vite'

import { Text } from '../text/Text'
import { Dot } from './Dot'

const meta: Meta<typeof Dot> = {
  title: 'Feedback/Dot',
  component: Dot,
  args: { intent: 'success' },
  argTypes: {
    intent: {
      control: 'select',
      options: ['neutral', 'brand', 'success', 'warning', 'danger', 'info'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'El punto de color que marca un estado. Estaba escrito a mano en cada chip de filtro y cada leyenda, cada vez con un tamaño distinto.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Intents: Story = {
  render: () => (
    <div className="flex items-center gap-md">
      {(['neutral', 'brand', 'success', 'warning', 'danger', 'info'] as const).map((intent) => (
        <Dot key={intent} intent={intent} />
      ))}
    </div>
  ),
}

export const Tamanos: Story = {
  render: () => (
    <div className="flex items-center gap-md">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Dot key={size} size={size} intent="brand" />
      ))}
    </div>
  ),
}

export const ConTextoAlLado: Story = {
  name: 'Decorativo: el texto ya dice el estado',
  render: () => (
    <div className="flex flex-col gap-xs">
      {[
        { intent: 'danger' as const, label: 'Sin stock' },
        { intent: 'warning' as const, label: 'Poco' },
        { intent: 'success' as const, label: 'Completo' },
      ].map((row) => (
        <div key={row.label} className="flex items-center gap-sm">
          <Dot intent={row.intent} />
          <Text size="xs">{row.label}</Text>
        </div>
      ))}
    </div>
  ),
}

export const SinTexto: Story = {
  name: 'Única señal: necesita label',
  parameters: {
    docs: {
      description: {
        story:
          'Cuando el punto es lo único que comunica el estado, label lo hace legible para el lector de pantalla. Conviene revisar si no correspondía texto visible: un color solo no comunica (WCAG 1.4.1).',
      },
    },
  },
  render: () => <Dot intent="danger" label="Sin stock" />,
}
