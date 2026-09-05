import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Modal } from './Modal'
import { Button } from '../button/Button'
import { Text } from '../text/Text'

const meta = {
  title: 'Overlays/Modal',
  component: Modal,
  args: {
    open: false,
    onClose: () => {},
    title: 'Guardar como canasta',
    description: 'Se guardan los 8 productos y los filtros activos.',
    size: 'md',
    closeOnBackdrop: true,
    hideCloseButton: false,
  },
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text', description: 'Lo que hay que saber ANTES de decidir.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    closeOnBackdrop: {
      control: 'boolean',
      description: 'Apagalo cuando cerrar por accidente pierde trabajo.',
    },
    hideCloseButton: {
      control: 'boolean',
      description: 'Sin X: solo para diálogos donde hay que elegir sí o sí.',
    },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Para DECIDIR. Tapa la pantalla y bloquea todo lo demás, así que solo se justifica cuando la decisión no puede esperar: si el contenido se puede configurar sin perder de vista lo de atrás es un Drawer, y si solo confirma algo que ya pasó es un Toast.',
      },
    },
  },
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Guardar canasta</Button>
        <Modal
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          footer={
            <>
              <Button variant="outline" intent="neutral" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={() => setOpen(false)}>Guardar canasta</Button>
            </>
          }
        >
          <Text size="sm" color="muted">
            Vas a poder volver a abrirla desde «Mis canastas».
          </Text>
        </Modal>
      </>
    )
  },
}

/** Destructivo: la acción peligrosa va última y en rojo. */
export const Destructivo: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button intent="danger" variant="outline" onClick={() => setOpen(true)}>
          Eliminar canasta
        </Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          size="sm"
          title="Eliminar «Semanal»"
          description="Se pierden los 12 productos y el historial de 90 días."
          footer={
            <>
              <Button variant="outline" intent="neutral" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button intent="danger" onClick={() => setOpen(false)}>
                Eliminar
              </Button>
            </>
          }
        />
      </>
    )
  },
}
