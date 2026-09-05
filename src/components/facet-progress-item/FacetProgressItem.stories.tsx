import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { FacetProgressItem } from './FacetProgressItem'

const meta = {
  title: 'Filtros/FacetProgressItem',
  component: FacetProgressItem,
  args: { name: 'Lácteos', value: 3, total: 12, active: false },
  argTypes: {
    name: { control: 'text' },
    value: { control: { type: 'range', min: 0, max: 12, step: 1 } },
    total: { control: { type: 'number', min: 1 } },
    active: { control: 'boolean', description: 'Sale como aria-pressed, no solo como color.' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Filtra y mide a la vez. Sirve cuando la pregunta no es «¿qué hay acá?» sino «¿dónde me falta?»: el contador contesta eso ANTES de hacer click, así que no hay que entrar a cada faceta para descubrirlo. La barra mide 3px y es decorativa — lo clickeable es la tarjeta entera, porque un objetivo de tres píxeles de alto no se toca.',
      },
    },
  },
} satisfies Meta<typeof FacetProgressItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Como grupo de filtros: uno activo por vez. */
export const ComoGrupo: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [active, setActive] = useState('Todo')
    const facets = [
      { name: 'Todo', value: 5, total: 24 },
      { name: 'Lácteos', value: 3, total: 12 },
      { name: 'Almacén', value: 2, total: 8 },
      { name: 'Bebidas', value: 0, total: 4 },
    ]
    return (
      <div className="flex flex-wrap gap-sm">
        {facets.map((facet) => (
          <FacetProgressItem
            key={facet.name}
            name={facet.name}
            value={facet.value}
            total={facet.total}
            active={active === facet.name}
            onClick={() => setActive(facet.name)}
          />
        ))}
      </div>
    )
  },
}
