import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Drawer } from './Drawer'
import { Button } from '../button/Button'
import { ToggleChip } from '../toggle-chip/ToggleChip'

const meta = {
  title: 'Overlays/Drawer',
  component: Drawer,
  args: {
    open: false,
    onClose: () => {},
    title: 'Filtros',
    side: 'right',
    width: 380,
    closeOnBackdrop: true,
  },
  argTypes: {
    title: { control: 'text' },
    side: { control: 'inline-radio', options: ['right', 'left'] },
    width: { control: { type: 'range', min: 280, max: 560, step: 20 } },
    closeOnBackdrop: {
      control: 'boolean',
      description: 'Apagalo cuando cerrar por accidente pierde trabajo.',
    },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Para CONFIGURAR sin perder el contexto: conserva el borde de la pantalla para dejar ver lo que está cambiando detrás. Encabezado y pie son fijos — solo el medio scrollea, así que «Aplicar» sigue visible con muchos filtros.',
      },
    },
  },
} satisfies Meta<typeof Drawer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    const [chains, setChains] = useState<string[]>(['Coto'])
    const toggle = (name: string) =>
      setChains((c) => (c.includes(name) ? c.filter((x) => x !== name) : [...c, name]))

    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Filtros ({chains.length})
        </Button>
        <Drawer
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button variant="outline" intent="neutral" fullWidth onClick={() => setChains([])}>
                Restablecer
              </Button>
              <Button fullWidth onClick={() => setOpen(false)}>
                Aplicar
              </Button>
            </>
          }
        >
          <div className="flex flex-wrap gap-sm">
            {['Coto', 'Jumbo', 'Carrefour', 'Día', 'Vea', 'Disco'].map((name) => (
              <ToggleChip
                key={name}
                label={name}
                selected={chains.includes(name)}
                onClick={() => toggle(name)}
              />
            ))}
          </div>
        </Drawer>
      </>
    )
  },
}

/** Con mucho contenido: el pie no se va con el scroll. */
export const ContenidoLargo: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Abrir
        </Button>
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          title="Filtros"
          footer={<Button fullWidth onClick={() => setOpen(false)}>Aplicar</Button>}
        >
          <div className="flex flex-col gap-md">
            {Array.from({ length: 24 }, (_, i) => (
              <label key={i} className="flex items-center gap-sm text-sm">
                <input type="checkbox" /> Filtro número {i + 1}
              </label>
            ))}
          </div>
        </Drawer>
      </>
    )
  },
}
