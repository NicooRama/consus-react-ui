import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { SwipeAction } from './SwipeAction'
import { Text } from '../text/Text'

const meta = {
  title: 'Móvil/SwipeAction',
  component: SwipeAction,
  args: { actionLabel: 'Quitar', intent: 'danger', width: 84, onAction: () => {}, children: null },
  argTypes: {
    actionLabel: { control: 'text' },
    intent: {
      control: 'select',
      options: ['brand', 'neutral', 'success', 'warning', 'danger', 'info'],
    },
    width: { control: { type: 'range', min: 60, max: 160, step: 4 } },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'El gesto NUNCA es el único camino: deslizar no se descubre, no funciona con teclado y no existe para un lector de pantalla. Por eso el panel revelado es un botón real alcanzable con Tab, y la misma acción tiene que estar además en el menú de la fila (WCAG 2.5.1 y 2.1.1). Acá, con mouse, se llega con Tab; con el dedo, arrastrando.',
      },
    },
  },
} satisfies Meta<typeof SwipeAction>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [rows, setRows] = useState(['Leche entera', 'Yerba mate', 'Aceite girasol'])
    return (
      <div className="flex max-w-[320px] flex-col gap-sm">
        {rows.map((name) => (
          <SwipeAction
            key={name}
            {...args}
            onAction={() => setRows((current) => current.filter((x) => x !== name))}
          >
            <div className="flex items-center gap-sm p-3">
              <span className="grid size-10 flex-none place-items-center rounded-lg bg-brand-soft text-[11px] font-bold text-brand-fg">
                1 L
              </span>
              <span className="flex min-w-0 flex-col">
                <Text size="xs" weight="bold">
                  {name}
                </Text>
                <Text size="xxs" color="subtle">
                  Coto · $1.290
                </Text>
              </span>
            </div>
          </SwipeAction>
        ))}
        {rows.length === 0 && (
          <Text size="xs" color="subtle">
            No queda nada en la lista.
          </Text>
        )}
      </div>
    )
  },
}
