import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { RadioCard } from './RadioCard'
import { RadioGroup } from './RadioGroup'
import { Badge } from '../badge/Badge'

const meta: Meta<typeof RadioCard> = {
  title: 'Forms/RadioCard',
  component: RadioCard,
  args: { value: 'none', title: 'No reemplazar', description: 'Si falta algo, no se envía y no se cobra.' },
  parameters: {
    docs: {
      description: {
        component:
          'Un `Radio` con `variant="card"`: título, descripción y logo opcional. Va dentro de un `RadioGroup`; con `minItemWidth` las tarjetas se reparten en grilla.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const GrupoDeReemplazo: Story = {
  render: function GrupoDeReemplazo() {
    const [value, setValue] = useState('none')
    return (
      <RadioGroup label="Si falta un producto" hideLabel value={value} onChange={setValue} minItemWidth={190}>
        <RadioCard value="contact" title="Contactarme" description="Te llaman para acordar la alternativa." />
        <RadioCard value="none" title="No reemplazar" description="Si falta algo, no se envía y no se cobra." />
        <RadioCard value="shop" title="Criterio de la tienda" description="La tienda elige un reemplazo similar." />
      </RadioGroup>
    )
  },
}

const VisaMark = () => (
  <span className="flex h-[26px] w-[40px] flex-none items-center justify-center rounded-sm bg-[#1a1f71] text-xxs font-bold italic text-white">
    VISA
  </span>
)

export const ConLogoYPastilla: Story = {
  render: function ConLogoYPastilla() {
    const [value, setValue] = useState('9090')
    return (
      <RadioGroup label="Tarjeta" hideLabel value={value} onChange={setValue} minItemWidth={220}>
        {['9090', '1612'].map(last => (
          <RadioCard
            key={last}
            value={last}
            align="center"
            leading={<VisaMark />}
            title={`•••• ${last}`}
            description="Crédito · vence 04/2028"
            meta={last === '9090' ? <Badge size="xs" shape="rounded" variant="soft">Principal</Badge> : undefined}
          />
        ))}
      </RadioGroup>
    )
  },
}
