import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Menu } from './Menu'
import { Text } from '../text/Text'

const meta = {
  title: 'Navegación/Menu',
  component: Menu,
  // `trigger` e `items` son obligatorios en las props: CSF3 los pide acá
  // aunque la story los pise en su `render`.
  args: {
    label: 'Acciones de la canasta',
    align: 'start',
    items: [],
    trigger: () => null,
  },
  argTypes: {
    label: { control: 'text' },
    align: { control: 'inline-radio', options: ['start', 'end'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Flechas para recorrer, Home/End a los extremos, Escape cierra devolviendo el foco al disparador. Las acciones destructivas se empujan al final detrás de un separador: el color no protege contra un click apurado, la distancia sí.',
      },
    },
  },
} satisfies Meta<typeof Menu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [last, setLast] = useState('—')
    return (
      <div className="flex flex-col gap-md">
        <Menu
          {...args}
          items={[
            { id: 'ver', label: 'Ver comparación', onSelect: () => setLast('Ver comparación') },
            { id: 'dup', label: 'Duplicar canasta', onSelect: () => setLast('Duplicar canasta') },
            { id: 'exp', label: 'Exportar a CSV', onSelect: () => setLast('Exportar a CSV'), disabled: true },
            {
              id: 'del',
              label: 'Eliminar canasta',
              destructive: true,
              onSelect: () => setLast('Eliminar canasta'),
            },
          ]}
          trigger={(props) => (
            <button
              type="button"
              {...props}
              className="inline-flex h-[38px] cursor-pointer items-center gap-sm rounded-md border border-line bg-surface px-md text-xs font-semibold text-fg"
            >
              Acciones de la canasta
            </button>
          )}
        />
        <Text size="xxs" color="subtle">
          Última acción: {last}
        </Text>
      </div>
    )
  },
}
