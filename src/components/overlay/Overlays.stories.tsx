import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { BottomSheet } from '../bottom-sheet/BottomSheet'
import { Button } from '../button/Button'
import { Drawer } from '../drawer/Drawer'
import { Modal } from '../modal/Modal'
import { Text } from '../text/Text'

const meta: Meta = {
  title: 'Overlays/Cuál uso',
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Los tres salen del mismo <dialog> con showModal(), así que la diferencia no es técnica: es qué está haciendo el usuario. El modal INTERRUMPE para que decidas una cosa y te vayas. El drawer ACOMPAÑA mientras ajustás algo cuyo efecto se ve detrás. La hoja aparece donde llega el pulgar. Abrí los tres seguidos para ver la diferencia.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const LosTresJuntos: Story = {
  // Sin controles a propósito: esta entrada NO documenta un componente, compara
  // tres. Lo manipulable de cada uno vive en Overlays/Modal, /Drawer y
  // /BottomSheet.
  parameters: { controls: { disable: true } },
  render: () => {
    const [modal, setModal] = useState(false)
    const [drawer, setDrawer] = useState(false)
    const [sheet, setSheet] = useState(false)

    return (
      <div className="flex flex-wrap gap-sm">
        <Button onClick={() => setModal(true)}>Modal — decidir</Button>
        <Button variant="outline" onClick={() => setDrawer(true)}>Drawer — configurar</Button>
        <Button variant="outline" intent="neutral" onClick={() => setSheet(true)}>Hoja — elegir</Button>

        <Modal
          open={modal}
          onClose={() => setModal(false)}
          title="Guardar como canasta"
          description="Se guardan los 8 productos y los filtros activos."
          footer={
            <>
              <Button variant="outline" intent="neutral" onClick={() => setModal(false)}>Cancelar</Button>
              <Button onClick={() => setModal(false)}>Guardar</Button>
            </>
          }
        >
          <Text size="sm" color="muted">Tapa todo: la decisión no puede esperar.</Text>
        </Modal>

        <Drawer
          open={drawer}
          onClose={() => setDrawer(false)}
          title="Filtros"
          footer={<Button fullWidth onClick={() => setDrawer(false)}>Aplicar</Button>}
        >
          <Text size="sm" color="muted">Deja ver lo que está cambiando detrás.</Text>
        </Drawer>

        <BottomSheet open={sheet} onClose={() => setSheet(false)} title="Ordenar por">
          <Text size="sm" color="muted">Aparece donde está el pulgar.</Text>
        </BottomSheet>
      </div>
    )
  },
}
