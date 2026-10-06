import type { Meta, StoryObj } from '@storybook/react-vite'

import { StatusProgress } from './StatusProgress'
import { Card } from '../card/Card'

const meta: Meta<typeof StatusProgress> = {
  title: 'Patrones/StatusProgress',
  component: StatusProgress,
  args: { label: 'Cargando productos…', value: 46, intent: 'info', busy: true, progressLabel: 'Avance de Carrefour' },
  decorators: [
    (Story) => (
      <Card className="max-w-[360px]">
        <Story />
      </Card>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: 'El estado de una tarea entre varias que corren a la vez: qué hace, cuánto lleva y una barra.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Corriendo: Story = {}

export const Terminada: Story = { args: { label: 'Listo para pagar', value: 100, intent: 'success', busy: false } }

export const ConError: Story = {
  args: { label: 'No pudimos armarlo', value: 32, intent: 'danger', busy: false, hideValue: true },
}
