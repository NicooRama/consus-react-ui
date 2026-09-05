import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Tabs, type TabItem } from './Tabs'

const ITEMS: TabItem[] = [
  { id: 'precios', label: 'Precios', badge: 8 },
  { id: 'historial', label: 'Historial' },
  { id: 'promos', label: 'Promos', badge: 3 },
]

const BODY: Record<string, string> = {
  precios: 'Última lectura hace 42 minutos en cuatro cadenas.',
  historial: 'La canasta acumula una baja del 4,1% desde julio.',
  promos: 'Dos 2×1 en lácteos y un 25% con tarjeta los miércoles.',
}

const meta = {
  title: 'Navegación/Tabs',
  component: Tabs,
  args: { items: ITEMS, label: 'Vistas del comparador', value: 'precios', onChange: () => {} },
  argTypes: {
    label: { control: 'text', description: 'Nombre del tablist. Puede haber más de uno por página.' },
    value: { control: 'select', options: ITEMS.map((i) => i.id) },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Se recorre con las flechas, no con Tab: la lista entera ocupa UNA parada de tabulación. Probá con el teclado — flechas, Home y End.',
      },
    },
  },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

/** La pestaña activa vive en el estado: si viniera del panel no se podría cambiar. */
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState(args.value)
    return (
      <Tabs {...args} value={value} onChange={setValue}>
        {BODY[value]}
      </Tabs>
    )
  },
}

export const ConDeshabilitada: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [value, setValue] = useState('precios')
    return (
      <Tabs
        label="Vistas del comparador"
        value={value}
        onChange={setValue}
        items={[
          { id: 'precios', label: 'Precios', badge: 8 },
          { id: 'historial', label: 'Historial', disabled: true },
          { id: 'promos', label: 'Promos', badge: 3 },
        ]}
      >
        Las flechas saltean la deshabilitada, pero sigue en el árbol de accesibilidad.
      </Tabs>
    )
  },
}
