import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { ChipGroup, ToggleChip } from './ToggleChip'

const meta: Meta<typeof ToggleChip> = {
  title: 'Patrones/ToggleChip',
  component: ToggleChip,
  args: { label: 'Todos' },
  parameters: {
    docs: {
      description: {
        component:
          'Un filtro que se prende y se apaga. `ChipGroup` es la fila que los contiene y le da nombre accesible al conjunto.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Seleccionado: Story = { args: { selected: true } }
export const ConContador: Story = { args: { count: 12 } }
export const ConContadorSeleccionado: Story = { args: { count: 12, selected: true } }

const Dot = ({ className }: { className: string }) => (
  <span aria-hidden="true" className={`h-[8px] w-[8px] flex-none rounded-full ${className}`} />
)

export const FilaDeEstados: Story = {
  render: function FilaDeEstados() {
    const [value, setValue] = useState('all')
    const chips = [
      { key: 'all', label: 'Todos', count: 42 },
      { key: 'none', label: 'Sin stock', count: 5, dot: 'bg-danger-solid' },
      { key: 'low', label: 'Poco', count: 11, dot: 'bg-warning-solid' },
      { key: 'ok', label: 'Completo', count: 26, dot: 'bg-success-solid' },
    ]
    return (
      <ChipGroup label="Estado del stock" scrollOnMobile>
        {chips.map((chip) => (
          <ToggleChip
            key={chip.key}
            label={chip.label}
            count={chip.count}
            selected={chip.key === value}
            leading={chip.dot ? <Dot className={chip.dot} /> : undefined}
            onClick={() => setValue(chip.key)}
          />
        ))}
      </ChipGroup>
    )
  },
}

const Logo = ({ children }: { children: string }) => (
  <span className="flex h-[18px] w-[34px] flex-none items-center justify-center rounded-sm bg-neutral-solid text-[8px] font-bold text-fg-on-neutral-solid">
    {children}
  </span>
)

export const SeleccionMultipleConLogos: Story = {
  render: function SeleccionMultiple() {
    const [selected, setSelected] = useState<string[]>(['coto'])
    const toggle = (id: string) =>
      setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    return (
      <ChipGroup label="Tiendas a comparar">
        {['coto', 'dia', 'jumbo', 'carrefour'].map((id) => (
          <ToggleChip
            key={id}
            label={id.charAt(0).toUpperCase() + id.slice(1)}
            emphasis="brand"
            dimWhenUnselected
            selected={selected.includes(id)}
            leading={<Logo>{id.slice(0, 3).toUpperCase()}</Logo>}
            onClick={() => toggle(id)}
          />
        ))}
      </ChipGroup>
    )
  },
}
