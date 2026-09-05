import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { BottomSheet } from './BottomSheet'
import { Button } from '../button/Button'

const meta = {
  title: 'Overlays/BottomSheet',
  component: BottomSheet,
  args: { open: false, onClose: () => {}, title: 'Ordenar por', hideTitle: false, closeOnBackdrop: true },
  argTypes: {
    title: { control: 'text' },
    hideTitle: {
      control: 'boolean',
      description: 'Lo oculta visualmente pero lo deja como nombre accesible del diálogo.',
    },
    closeOnBackdrop: { control: 'boolean' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'El menú desplegable de una pantalla chica. Existe aparte de `Menu` por una razón física: la mitad superior de un teléfono queda fuera del alcance del pulgar con una mano, y un menú anclado al disparador se abre ahí. La hoja aparece donde está el pulgar.',
      },
    },
  },
} satisfies Meta<typeof BottomSheet>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    const [order, setOrder] = useState('Precio más bajo')
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Ordenar: {order}
        </Button>
        <BottomSheet {...args} open={open} onClose={() => setOpen(false)}>
          <div className="flex flex-col">
            {['Precio más bajo', 'Mayor baja semanal', 'Actualizado recientemente'].map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setOrder(label)
                  setOpen(false)
                }}
                className="flex h-12 cursor-pointer items-center border-none border-b border-b-line-muted bg-transparent px-1 text-left text-sm text-fg last:border-b-0"
              >
                {label}
              </button>
            ))}
          </div>
        </BottomSheet>
      </>
    )
  },
}
