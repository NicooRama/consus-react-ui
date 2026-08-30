import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { QuantityStepper } from './QuantityStepper'

const meta: Meta<typeof QuantityStepper> = {
  title: 'Patrones/QuantityStepper',
  component: QuantityStepper,
  parameters: {
    docs: {
      description: {
        component:
          'Los botones no se deshabilitan mientras se guarda: el guardado va con debounce justamente para poder tocar varias veces seguidas.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const Demo = (props: { layout?: 'spread' | 'compact'; min?: number; updating?: boolean }) => {
  const [quantity, setQuantity] = useState(3)
  return (
    <div className="w-[220px]">
      <QuantityStepper
        quantity={quantity}
        onAdd={() => setQuantity((q) => q + 1)}
        onSubtract={() => setQuantity((q) => q - 1)}
        label="Cafe La Virginia"
        {...props}
      />
    </div>
  )
}

export const Default: Story = { render: () => <Demo /> }
export const Compacto: Story = { render: () => <Demo layout="compact" /> }
export const Guardando: Story = { render: () => <Demo updating /> }
export const MinimoEnUno: Story = { render: () => <Demo min={1} /> }
