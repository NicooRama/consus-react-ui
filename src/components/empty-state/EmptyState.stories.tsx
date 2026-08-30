import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../button/Button'
import { EmptyState } from './EmptyState'

const meta: Meta<typeof EmptyState> = {
  title: 'Patrones/EmptyState',
  component: EmptyState,
  args: {
    title: 'Compará precios entre tiendas',
    description: 'Seleccioná al menos 2 tiendas para empezar a comparar precios.',
  },
  parameters: {
    docs: {
      description: {
        component:
          'El vacío de una grilla entera. Para el vacío de UNA tarjeta dentro de un listado, usar `EmptyMessageCard`.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const Balance = () => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
    <path
      d="M12 3v18M5 21h14M6 7l-3 6h6L6 7Zm12 0-3 6h6l-3-6ZM4 7h16"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const Default: Story = { args: { icon: <Balance /> } }

export const ConPie: Story = {
  args: {
    icon: <Balance />,
    footer: (
      <div className="rounded-xl border border-line bg-canvas px-sm py-xxs text-xxs font-semibold text-fg-subtle">
        0/2 tiendas seleccionadas
      </div>
    ),
  },
}

export const ConAccion: Story = {
  args: {
    icon: <Balance />,
    title: 'Todavía no tenés listas',
    description: 'Armá una lista con lo que comprás siempre y compará el total entre súpers.',
    action: <Button>Crear mi primera lista</Button>,
  },
}

export const SinResultados: Story = {
  name: 'Sin resultados (variante plana)',
  args: {
    variant: 'plain',
    title: 'No encontramos productos',
    description: 'No hay resultados para “café instantáneo”. Probá con otro nombre.',
  },
}
