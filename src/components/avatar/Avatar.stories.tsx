import type { Meta, StoryObj } from '@storybook/react-vite'

import { Avatar, AvatarGroup } from './Avatar'

const meta = {
  title: 'Átomos/Avatar',
  component: Avatar,
  args: { name: 'Martina Ayala', size: 'md', intent: 'brand', status: 'none' },
  argTypes: {
    name: { control: 'text', description: 'De acá salen las iniciales Y el texto alternativo.' },
    src: { control: 'text', description: 'Dejalo vacío para ver el respaldo de iniciales.' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    intent: {
      control: 'select',
      options: ['brand', 'neutral', 'success', 'warning', 'danger', 'info'],
      description: 'Tinte del respaldo. Sirve para distinguir personas en una lista.',
    },
    status: { control: 'inline-radio', options: ['none', 'online', 'busy', 'away', 'offline'] },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Con una URL rota: el respaldo tiene que verse como "sin foto", no como un error. */
export const ImagenRota: Story = { args: { src: '/no-existe.jpg' } }

export const Tamanos: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-md">
      <Avatar name="Martina Ayala" size="sm" />
      <Avatar name="Martina Ayala" size="md" />
      <Avatar name="Martina Ayala" size="lg" />
    </div>
  ),
}

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-md">
      <Avatar name="En línea" status="online" />
      <Avatar name="Ocupado" status="busy" intent="danger" />
      <Avatar name="Ausente" status="away" intent="warning" />
      <Avatar name="Desconectado" status="offline" intent="neutral" />
    </div>
  ),
}

/** Corta en `max` y resume: quince avatares apilados no identifican a nadie. */
export const Grupo: StoryObj<typeof AvatarGroup> = {
  parameters: { controls: { disable: true } },
  render: () => (
    <AvatarGroup
      max={4}
      people={[
        { name: 'Martina Ayala' },
        { name: 'Juan Pérez', intent: 'info' },
        { name: 'Carla Suárez', intent: 'success' },
        { name: 'Luis Rossi', intent: 'warning' },
        { name: 'Ana Molina' },
        { name: 'Pedro Díaz' },
        { name: 'Sofía Luna' },
      ]}
    />
  ),
}
