import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProcessSteps } from './ProcessSteps'
import { Card } from '../card/Card'

const meta: Meta<typeof ProcessSteps> = {
  title: 'Patrones/ProcessSteps',
  component: ProcessSteps,
  args: {
    label: 'Avance del pedido',
    steps: [
      { id: 'queue', label: 'En la cola', status: 'done', detail: 'Listo' },
      { id: 'login', label: 'Entrando a tu cuenta', status: 'done', detail: 'Listo' },
      { id: 'clean', label: 'Vaciando el carrito', status: 'done', detail: 'Listo' },
      { id: 'items', label: 'Cargando productos', status: 'current', detail: '2 de 4 productos' },
      { id: 'save', label: 'Guardando el carrito', status: 'upcoming' },
    ],
  },
  decorators: [
    (Story) => (
      <Card className="max-w-[320px]">
        <Story />
      </Card>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Los pasos de un proceso que corre solo: lo hecho, lo que está corriendo y lo que viene. El usuario no lo maneja, lo mira.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const EnCurso: Story = {}

/** Con ancho y estados cortos, el detalle va a la derecha. */
export const DetalleAlFinal: Story = {
  args: {
    detailPlacement: 'end',
    steps: [
      { id: 'connect', label: 'Conectando con Carrefour', status: 'done', detail: 'Listo' },
      { id: 'session', label: 'Verificando tu sesión', status: 'done', detail: 'Listo' },
      { id: 'prices', label: 'Confirmando precios y stock', status: 'current', detail: 'En curso' },
      { id: 'prepare', label: 'Preparando el checkout', status: 'upcoming' },
    ],
  },
  decorators: [
    (Story) => (
      <Card className="max-w-[560px]">
        <Story />
      </Card>
    ),
  ],
}

export const Terminado: Story = {
  args: {
    steps: ['En la cola', 'Entrando a tu cuenta', 'Vaciando el carrito', 'Cargando productos', 'Guardando el carrito'].map(
      (label, index) => ({ id: String(index), label, status: 'done' as const, detail: 'Listo' }),
    ),
  },
}
