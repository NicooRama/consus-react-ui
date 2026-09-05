import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Alert } from './Alert'
import { Button } from '../button/Button'

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  args: {
    intent: 'info',
    title: 'Los precios de Vea se leen una vez al día',
    children: 'El resto de las cadenas se actualiza cada seis horas.',
  },
  argTypes: {
    intent: { control: 'inline-radio', options: ['info', 'success', 'warning', 'danger'] },
    title: { control: 'text' },
    children: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Vive en el flujo y persiste: es contexto, no notificación. Un error que hay que resolver nunca va en un toast, porque desaparece antes de poder actuar.',
      },
    },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Intents: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-sm">
      <Alert intent="info" title="Los precios de Vea se leen una vez al día">
        El resto de las cadenas se actualiza cada seis horas.
      </Alert>
      <Alert intent="success" title="Canasta completa">
        Los 12 productos tienen precio en al menos dos cadenas.
      </Alert>
      <Alert intent="warning" title="Tres precios tienen más de 48 horas">
        La comparación puede no reflejar la góndola de hoy.
      </Alert>
      <Alert intent="danger" title="No pudimos leer Jumbo">
        La cadena bloqueó las consultas automáticas desde ayer a las 18:00.
      </Alert>
    </div>
  ),
}

/** Como mucho dos acciones. Con más, esto es un panel y no un aviso. */
export const ConAcciones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <Alert
      intent="warning"
      title="Tres precios tienen más de 48 horas"
      actions={
        <>
          <Button size="sm" variant="outline" intent="warning">
            Reintentar lectura
          </Button>
          <Button size="sm" variant="ghost" intent="neutral">
            Ver detalle
          </Button>
        </>
      }
    >
      La comparación puede no reflejar la góndola de hoy.
    </Alert>
  ),
}

/** La X solo aparece cuando el aviso se puede decidir ignorar. */
export const Descartable: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [visible, setVisible] = useState(true)
    if (!visible)
      return (
        <Button size="sm" variant="outline" onClick={() => setVisible(true)}>
          Restaurar
        </Button>
      )
    return (
      <Alert intent="danger" title="No pudimos leer Jumbo" onDismiss={() => setVisible(false)}>
        La cadena bloqueó las consultas automáticas desde ayer a las 18:00.
      </Alert>
    )
  },
}
