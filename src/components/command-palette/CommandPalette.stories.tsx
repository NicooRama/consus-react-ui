import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { CommandPalette } from './CommandPalette'
import { Button } from '../button/Button'
import { Kbd } from '../kbd/Kbd'
import { Text } from '../text/Text'

const meta = {
  title: 'Overlays/CommandPalette',
  component: CommandPalette,
  args: {
    open: false,
    onClose: () => {},
    commands: [],
    placeholder: 'Buscar comandos, canastas o tiendas',
    emptyTitle: 'Sin comandos para esa búsqueda',
    emptyHint: 'Probá con «exportar», «canasta» o «tema».',
  },
  argTypes: {
    placeholder: { control: 'text' },
    emptyTitle: { control: 'text', description: 'Escribí «zzz» para verlo.' },
    emptyHint: { control: 'text' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Un acelerador, nunca el único camino: todo lo que está acá tiene que existir también en la interfaz, porque la paleta se descubre sabiendo que existe. La columna de atajos enseña el camino directo mientras se la usa, que es cómo se pasa de buscar a recordar.',
      },
    },
  },
} satisfies Meta<typeof CommandPalette>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    const [last, setLast] = useState('—')
    return (
      <div className="flex flex-col items-start gap-md">
        <Button onClick={() => setOpen(true)}>
          Abrir la paleta <Kbd>⌘+K</Kbd>
        </Button>
        <Text size="xxs" color="subtle">
          Último comando: {last}
        </Text>
        <CommandPalette
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          commands={[
            { id: '1', label: 'Nueva comparación', group: 'Acciones', hint: 'C', onRun: () => setLast('Nueva comparación') },
            { id: '2', label: 'Importar lista de precios', group: 'Acciones', hint: 'I', onRun: () => setLast('Importar lista') },
            { id: '3', label: 'Exportar a CSV', group: 'Acciones', hint: 'E', onRun: () => setLast('Exportar a CSV') },
            { id: '4', label: 'Ir a Comparador', group: 'Navegar', hint: '1', onRun: () => setLast('Ir a Comparador') },
            { id: '5', label: 'Ir a Canastas', group: 'Navegar', hint: '2', onRun: () => setLast('Ir a Canastas') },
            {
              id: '6',
              label: 'Cambiar a tema oscuro',
              group: 'Preferencias',
              hint: 'D',
              keywords: ['dark', 'noche'],
              onRun: () => setLast('Tema oscuro'),
            },
          ]}
        />
      </div>
    )
  },
}
