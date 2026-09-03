import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { QuantityStepper, type QuantityStepperProps } from './QuantityStepper'

const meta: Meta<typeof QuantityStepper> = {
  title: 'Patrones/QuantityStepper',
  component: QuantityStepper,
  args: { quantity: 3, layout: 'spread', min: 0, max: 99, updating: false, label: 'Cantidad' },
  argTypes: {
    quantity: { control: { type: 'number', min: 0 } },
    layout: { control: 'inline-radio', options: ['spread', 'compact'] },
    min: { control: 'number' },
    max: { control: 'number' },
    updating: { control: 'boolean', description: 'Bloquea los botones mientras se sincroniza.' },
    label: { control: 'text' },
  },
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

/**
 * La cantidad vive en el estado del demo, no en los args: el componente es
 * controlado, así que si el valor viniera del panel los botones no moverían
 * nada. `quantity` en los args solo fija el punto de partida.
 */
const Demo = ({ quantity: initial = 3, ...props }: Partial<QuantityStepperProps>) => {
  const [quantity, setQuantity] = useState(initial)
  useEffect(() => setQuantity(initial), [initial])
  return (
    <div className="w-[220px]">
      <QuantityStepper
        {...props}
        quantity={quantity}
        onAdd={() => setQuantity((q) => q + 1)}
        onSubtract={() => setQuantity((q) => q - 1)}
      />
    </div>
  )
}

export const Default: Story = { render: (args) => <Demo {...args} /> }
export const Compacto: Story = { render: (args) => <Demo {...args} layout="compact" /> }
export const Guardando: Story = { render: (args) => <Demo {...args} updating /> }
export const MinimoEnUno: Story = { render: (args) => <Demo {...args} min={1} /> }
