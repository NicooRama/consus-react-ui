import type { Meta, StoryObj } from '@storybook/react-vite'

import { Fab } from './Fab'

const Plus = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
)

const meta = {
  title: 'Móvil/Fab',
  component: Fab,
  args: { intent: 'brand', floating: false, children: 'Agregar producto' },
  argTypes: {
    intent: {
      control: 'select',
      options: ['brand', 'neutral', 'success', 'warning', 'danger', 'info'],
    },
    children: {
      control: 'text',
      description:
        'Vaciá el campo para verlo circular. Sin etiqueta, aria-label pasa a ser obligatorio.',
    },
    floating: { control: 'boolean', description: 'Lo fija al borde inferior de la ventana.' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Uno por pantalla: flota por encima del contenido y tapa lo que está debajo, así que dos compiten entre sí y ninguno se lee como «la» acción. En flotante se apoya en la variable --consus-fab-offset para no quedar encima de una MobileNavBar.',
      },
    },
  },
} satisfies Meta<typeof Fab>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => <Fab {...args} icon={<Plus />} aria-label="Agregar producto" />,
}

export const Variantes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-wrap items-center gap-md">
      <Fab icon={<Plus />} aria-label="Agregar" />
      <Fab icon={<Plus />}>Con etiqueta</Fab>
      <Fab intent="neutral">Solo texto</Fab>
      <Fab intent="danger" icon={<Plus />} aria-label="Eliminar" />
    </div>
  ),
}
