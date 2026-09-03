import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { SearchField, type SearchFieldProps } from './SearchField'

const meta: Meta<typeof SearchField> = {
  title: 'Patrones/SearchField',
  component: SearchField,
  args: {
    placeholder: 'Buscar productos…',
    submitLabel: 'Buscar',
    loading: false,
    disabled: false,
    width: 360,
  },
  argTypes: {
    placeholder: { control: 'text' },
    submitLabel: { control: 'text' },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    width: { control: { type: 'range', min: 160, max: 720, step: 20 } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'La presencia de `onSubmit` decide la forma: con el, la busqueda se confirma (form + boton, Enter hace lo mismo); sin el, el filtro es en vivo sobre lo ya cargado.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

/**
 * El texto vive en el estado del demo: `SearchField` es controlado, así que si
 * `value` viniera del panel no se podría tipear.
 */
const Demo = (props: Partial<SearchFieldProps>) => {
  const [value, setValue] = useState('')
  return <SearchField {...(props as SearchFieldProps)} value={value} onChange={setValue} />
}

export const FiltroEnVivo: Story = { render: (args) => <Demo {...args} /> }
export const BusquedaQueSeConfirma: Story = { render: (args) => <Demo {...args} onSubmit={() => {}} /> }
export const Buscando: Story = { render: (args) => <Demo {...args} onSubmit={() => {}} loading /> }
export const Deshabilitada: Story = { render: (args) => <Demo {...args} onSubmit={() => {}} disabled /> }
