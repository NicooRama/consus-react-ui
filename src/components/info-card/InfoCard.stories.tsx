import type { Meta, StoryObj } from '@storybook/react-vite'

import { InfoCard } from './InfoCard'
import { Button } from '../button/Button'
import type { ConsusIntent } from '../../utils/types'

const meta = {
  title: 'Cards/InfoCard',
  component: InfoCard,
  args: { message: 'This is an informational message.' },
  argTypes: {
    intent: {
      control: 'inline-radio',
      options: ['info', 'success', 'warning', 'danger', 'brand', 'neutral'],
    },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md'] },
    live: { control: 'boolean' },
  },
} satisfies Meta<typeof InfoCard>

export default meta
type Story = StoryObj<typeof meta>

const INTENTS: ConsusIntent[] = ['info', 'success', 'warning', 'danger', 'brand', 'neutral']

export const Playground: Story = {}

/** Cada intent trae su icono y su par de contraste validado. */
export const Intents: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
      {INTENTS.map((intent) => (
        <InfoCard {...args} key={intent} intent={intent} message={`Aviso de tipo ${intent}.`} />
      ))}
    </div>
  ),
}

export const ConTitulo: Story = {
  render: (args) => (
    <div style={{ maxWidth: 520 }}>
      <InfoCard
        {...args}
        intent="warning"
        title="Tu plan vence en 3 días"
        message="Renovalo antes del 15 de agosto para no perder acceso a los reportes."
      />
    </div>
  ),
}

export const ConAccion: Story = {
  render: (args) => (
    <div style={{ maxWidth: 520 }}>
      <InfoCard
        {...args}
        intent="danger"
        title="No pudimos procesar el pago"
        message="La tarjeta terminada en 4242 fue rechazada."
        action={
          <Button variant="link" intent="danger" size="sm">
            Actualizar método de pago
          </Button>
        }
      />
    </div>
  ),
}

export const Descartable: Story = {
  render: (args) => (
    <div style={{ maxWidth: 520 }}>
      <InfoCard
        {...args}
        intent="success"
        message="Los cambios se guardaron."
        onDismiss={() => {}}
        dismissLabel="Cerrar aviso"
      />
    </div>
  ),
}

/**
 * `live` solo cuando el aviso aparece POR una acción del usuario.
 *
 * Un aviso estático anunciado como región viva al cargar la página es ruido — y
 * con `danger`/`warning`, que usan `role="alert"`, además interrumpe al lector.
 */
export const RegionViva: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
      <InfoCard {...args} live intent="success" message='live + success → role="status"' />
      <InfoCard {...args} live intent="danger" message='live + danger → role="alert"' />
      <InfoCard {...args} intent="info" message='sin live → role="note"' />
    </div>
  ),
}

export const SinIcono: Story = {
  render: (args) => (
    <div style={{ maxWidth: 520 }}>
      <InfoCard {...args} icon={false} message="Un aviso sin icono, solo con el acento lateral." />
    </div>
  ),
}
