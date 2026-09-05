import type { Meta, StoryObj } from '@storybook/react-vite'

import { StatusChip } from './StatusChip'

const Sun = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
  </svg>
)

const Moon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z" />
  </svg>
)

const meta = {
  title: 'Átomos/StatusChip',
  component: StatusChip,
  args: { children: 'De día', intent: 'warning' },
  argTypes: {
    children: { control: 'text' },
    intent: {
      control: 'select',
      options: ['brand', 'neutral', 'success', 'warning', 'danger', 'info'],
    },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Contra Badge: Badge es el estado de una entidad y se lee solo. Este es una condición que califica a OTRA cosa — aparece pegado a un dato y no tiene sentido sin él. Por eso es más chico, sin borde, y nunca va suelto en una fila. El ícono es lo que lo hace no depender del color: a 10px, con daltonismo, el tinte no distingue nada.',
      },
    },
  },
} satisfies Meta<typeof StatusChip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { icon: <Sun /> } }

export const Intents: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-sm">
      <StatusChip intent="warning" icon={<Sun />}>De día</StatusChip>
      <StatusChip intent="info" icon={<Moon />}>Nocturno</StatusChip>
      <StatusChip intent="success">Con promo</StatusChip>
      <StatusChip intent="danger">Sin stock</StatusChip>
      <StatusChip intent="neutral">Solo online</StatusChip>
    </div>
  ),
}

/** Pegado al dato que califica, que es su único uso válido. */
export const JuntoAUnDato: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <span className="flex items-center gap-sm text-sm font-bold">
      $3.160
      <StatusChip intent="success">2×1 los martes</StatusChip>
    </span>
  ),
}
