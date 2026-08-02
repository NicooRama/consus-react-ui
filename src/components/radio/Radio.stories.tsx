import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Radio } from './Radio'
import { RadioGroup } from './RadioGroup'

// `label` y `children` son obligatorios en las props, así que CSF3 exige
// defaults acá; cada story los pisa con su propio `render`.
const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  args: { label: 'Método de envío', children: null },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

const Controlado = ({ orientation }: { orientation?: 'vertical' | 'horizontal' }) => {
  const [value, setValue] = useState('normal')
  return (
    <RadioGroup
      label="Método de envío"
      name="shipping"
      value={value}
      onChange={setValue}
      orientation={orientation}
    >
      <Radio value="normal">Estándar (3 a 5 días)</Radio>
      <Radio value="express">Express (24 h)</Radio>
      <Radio value="pickup">Retiro en sucursal</Radio>
    </RadioGroup>
  )
}

export const Default: Story = { render: () => <Controlado /> }
export const Horizontal: Story = { render: () => <Controlado orientation="horizontal" /> }

export const Estados: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <RadioGroup label="Con error" errorText="Elegí una opción para continuar">
        <Radio value="a" invalid>
          Opción A
        </Radio>
        <Radio value="b" invalid>
          Opción B
        </Radio>
      </RadioGroup>

      <RadioGroup label="Grupo deshabilitado" disabled>
        <Radio value="a">Opción A</Radio>
        <Radio value="b">Opción B</Radio>
      </RadioGroup>
    </div>
  ),
}

export const Tamanos: Story = {
  render: () => (
    <RadioGroup label="Tamaños" name="sizes">
      <Radio value="sm" size="sm">
        Small
      </Radio>
      <Radio value="md" size="md">
        Medium
      </Radio>
      <Radio value="lg" size="lg">
        Large
      </Radio>
    </RadioGroup>
  ),
}
