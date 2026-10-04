import type { Meta, StoryObj } from '@storybook/react-vite'

import { StatusBanner } from './StatusBanner'
import { ProgressBar } from '../progress-bar/ProgressBar'

const progress = (loaded: number, total: number, percent: number) => (
  <>
    <div className="flex justify-between gap-xs text-xs text-fg-muted">
      <span className="font-bold">
        {loaded} de {total} cargados
      </span>
      <span>{percent}%</span>
    </div>
    <ProgressBar completed={percent} intent="info" label="Avance" />
  </>
)

const meta: Meta<typeof StatusBanner> = {
  title: 'Patrones/StatusBanner',
  component: StatusBanner,
  args: {
    intent: 'info',
    busy: true,
    title: 'Estamos armando tu carrito en Carrefour',
    description: 'Cargando productos…',
  },
  parameters: {
    docs: {
      description: {
        component:
          'El estado de un proceso, arriba de la pantalla que depende de él: en qué anda y cuánto falta. Cambia de intención a medida que avanza.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const EnCurso: Story = { args: { aside: progress(2, 4, 70) } }

export const Terminado: Story = {
  args: {
    intent: 'success',
    busy: false,
    title: 'Tu carrito está listo en Carrefour',
    description: 'Revisá envío y pago para terminar la compra.',
  },
}

export const ConError: Story = {
  args: {
    intent: 'danger',
    busy: false,
    title: 'No pudimos armar el carrito',
    description: 'Carrefour rechazó las credenciales.',
  },
}
