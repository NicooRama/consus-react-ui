import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { SearchField } from './SearchField'

const meta: Meta<typeof SearchField> = {
  title: 'Patrones/SearchField',
  component: SearchField,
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

const Demo = (props: { onSubmit?: () => void; loading?: boolean; disabled?: boolean }) => {
  const [value, setValue] = useState('')
  return <SearchField value={value} onChange={setValue} placeholder="Buscar producto..." {...props} />
}

export const FiltroEnVivo: Story = { render: () => <Demo /> }
export const BusquedaQueSeConfirma: Story = { render: () => <Demo onSubmit={() => {}} /> }
export const Buscando: Story = { render: () => <Demo onSubmit={() => {}} loading /> }
export const Deshabilitada: Story = { render: () => <Demo onSubmit={() => {}} disabled /> }
