import type { Meta, StoryObj } from '@storybook/react-vite'

import { NumberedSection } from './NumberedSection'
import { Badge } from '../badge/Badge'

const meta: Meta<typeof NumberedSection> = {
  title: 'Patrones/NumberedSection',
  component: NumberedSection,
  args: {
    number: 3,
    title: 'Día y horario',
    description: 'El costo de envío depende de la franja.',
    children: 'Contenido de la sección',
  },
  parameters: {
    docs: {
      description: {
        component: 'Sección numerada de un formulario largo. El número se pinta de marca cuando está completa.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Pendiente: Story = {}
export const Completa: Story = { args: { done: true } }
export const ConAccion: Story = {
  args: {
    number: 4,
    title: 'Facturación',
    done: true,
    description: undefined,
    actions: (
      <Badge intent="info" size="xs" shape="rounded" variant="soft">
        Definida por la tienda
      </Badge>
    ),
  },
}
