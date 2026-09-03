import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Radio } from './Radio'
import { RadioGroup, type RadioGroupProps } from './RadioGroup'

// `label` y `children` son obligatorios en las props, así que CSF3 exige
// defaults acá; cada story los pisa con su propio `render`.
const meta = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  args: {
    label: 'Método de envío',
    children: null,
    orientation: 'vertical',
    disabled: false,
    hideLabel: false,
    errorText: '',
  },
  argTypes: {
    label: { control: 'text', description: 'Se renderiza como <legend> del fieldset.' },
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    hideLabel: { control: 'boolean', description: 'Oculta el legend sin sacarlo del árbol de accesibilidad.' },
    disabled: { control: 'boolean', description: 'Deshabilita el grupo entero.' },
    errorText: { control: 'text' },
  },
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

/**
 * La opción elegida vive en el estado del demo: `RadioGroup` es controlado, así
 * que si `value` viniera del panel no se podría cambiar haciendo click.
 */
const Controlado = (props: Partial<RadioGroupProps>) => {
  const [value, setValue] = useState('normal')
  return (
    <RadioGroup
      {...(props as RadioGroupProps)}
      name="shipping"
      value={value}
      onChange={setValue}
    >
      <Radio value="normal">Estándar (3 a 5 días)</Radio>
      <Radio value="express">Express (24 h)</Radio>
      <Radio value="pickup">Retiro en sucursal</Radio>
    </RadioGroup>
  )
}

export const Default: Story = { render: (args) => <Controlado {...args} /> }
export const Horizontal: Story = { render: (args) => <Controlado {...args} orientation="horizontal" /> }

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
