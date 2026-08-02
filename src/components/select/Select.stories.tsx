import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Select } from './Select'

const meta = {
  title: 'Inputs/Select',
  component: Select,
  args: { items: [], selected: null, onChange: () => {}, 'aria-label': 'Fruta' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
  },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

interface Fruit {
  id: number
  name: string
}

const fruits: Fruit[] = [
  { id: 1, name: 'Apple' },
  { id: 2, name: 'Banana' },
  { id: 3, name: 'Cherry' },
  { id: 4, name: 'Damson' },
  { id: 5, name: 'Elderberry' },
]

export const Default: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<Fruit | null>(null)
    return (
      <div style={{ width: 240 }}>
        <Select<Fruit>
          {...args}
          items={fruits}
          selected={selected}
          onChange={setSelected}
          render="name"
          placeholder="Pick a fruit"
        />
      </div>
    )
  },
}

/**
 * Probar con teclado: ↑↓ navega, Home/End va a los extremos, escribir una letra
 * salta a esa opción, Enter selecciona, Escape cierra y devuelve el foco.
 * El foco nunca sale del trigger — se sigue por `aria-activedescendant`.
 */
export const Teclado: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<Fruit | null>(null)
    return (
      <div style={{ width: 240 }}>
        <Select<Fruit>
          {...args}
          items={fruits}
          selected={selected}
          onChange={setSelected}
          render="name"
          placeholder="Navegá con el teclado"
        />
      </div>
    )
  },
}

export const Estados: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 240 }}>
      <Select<Fruit>
        {...args}
        items={fruits}
        selected={fruits[1]}
        onChange={() => {}}
        render="name"
      />
      <Select<Fruit>
        {...args}
        items={fruits}
        selected={null}
        onChange={() => {}}
        render="name"
        placeholder="Inválido"
        invalid
      />
      <Select<Fruit>
        {...args}
        items={fruits}
        selected={null}
        onChange={() => {}}
        render="name"
        placeholder="Deshabilitado"
        disabled
      />
    </div>
  ),
}

/** Comparten token de altura con `Button` e `Input` del mismo tamaño. */
export const Sizes: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<Fruit | null>(null)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 240 }}>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <Select<Fruit>
            {...args}
            key={size}
            size={size}
            items={fruits}
            selected={selected}
            onChange={setSelected}
            render="name"
            placeholder={`Size ${size}`}
          />
        ))}
      </div>
    )
  },
}
