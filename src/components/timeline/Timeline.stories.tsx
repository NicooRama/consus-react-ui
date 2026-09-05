import type { Meta, StoryObj } from '@storybook/react-vite'

import { Timeline } from './Timeline'

const meta = {
  title: 'Patrones/Timeline',
  component: Timeline,
  args: {
    events: [
      { id: '1', title: 'Coto bajó leche entera 4,2%', meta: 'Hoy · 09:14', intent: 'success' },
      {
        id: '2',
        title: 'Café molido quedó sin stock en Coto',
        meta: 'Ayer · 17:40',
        intent: 'warning',
      },
      { id: '3', title: 'Martina creó la canasta «Semanal»', meta: 'Lunes · 11:02' },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Es una lista ordenada porque el orden ES la información: "primero A, después B" es lo que se está contando. La línea vertical la corta el último evento — si colgara hacia abajo, insinuaría que hay más.',
      },
    },
  },
} satisfies Meta<typeof Timeline>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Con un solo evento no se dibuja línea: no hay nada que conectar. */
export const UnSoloEvento: Story = {
  args: { events: [{ id: '1', title: 'Se creó la canasta', meta: 'Hace un momento' }] },
}

export const ConDetalle: Story = {
  args: {
    events: [
      {
        id: '1',
        title: 'Se importó la lista de precios',
        meta: 'Hoy · 08:00',
        intent: 'brand',
        children: '412 productos leídos, 8 descartados por falta de EAN.',
      },
      { id: '2', title: 'Se programó la próxima lectura', meta: 'Hoy · 08:01' },
    ],
  },
}
