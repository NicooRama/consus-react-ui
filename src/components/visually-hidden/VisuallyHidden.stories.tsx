import type { Meta, StoryObj } from '@storybook/react-vite'

import { Badge } from '../badge/Badge'
import { Text } from '../text/Text'
import { VisuallyHidden } from './VisuallyHidden'

const meta: Meta<typeof VisuallyHidden> = {
  title: 'Typography/VisuallyHidden',
  component: VisuallyHidden,
  args: { children: ' — estado de la factura', as: 'span' },
  argTypes: {
    children: { control: 'text', description: 'Texto que solo oye el lector de pantalla.' },
    as: { control: 'inline-radio', options: ['span', 'div', 'p'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Texto que solo existe para el lector de pantalla. Preferir aria-label cuando el elemento no tiene texto propio: esto es para AGREGAR contexto a un texto que sí existe, porque un aria-label en ese caso reemplaza al contenido y se pierde lo que ya decía.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="flex flex-col gap-sm">
      <Text size="xs" color="subtle">
        Visualmente hay un badge que dice solo “Vencido”. El lector anuncia “Vencido — estado de la
        factura”.
      </Text>
      <Badge intent="danger">
        Vencido
        <VisuallyHidden {...args} />
      </Badge>
    </div>
  ),
}
