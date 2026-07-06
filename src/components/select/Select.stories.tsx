import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Select } from './Select'

const meta = {
  title: 'Inputs/Select',
  component: Select,
  args: { items: [], selected: null, onChange: () => {} },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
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

export const Sizes: Story = {
  render: () => {
    const [selected, setSelected] = useState<Fruit | null>(null)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 240 }}>
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <Select<Fruit>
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
