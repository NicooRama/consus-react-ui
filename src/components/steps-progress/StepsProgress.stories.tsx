import type { Meta, StoryObj } from '@storybook/react-vite'

import { StepsProgress } from './StepsProgress'

const meta: Meta<typeof StepsProgress> = {
  title: 'Patrones/StepsProgress',
  component: StepsProgress,
  args: {
    label: 'Progreso del checkout',
    steps: [
      { id: 'repl', label: 'Reemplazos', done: true },
      { id: 'addr', label: 'Entrega', done: true },
      { id: 'slot', label: 'Horario', done: false },
      { id: 'bill', label: 'Facturación', done: true },
      { id: 'pay', label: 'Pago', done: false },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Qué pasos de un formulario en una sola pantalla están completos. Para un asistente paso a paso está `Stepper`.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
