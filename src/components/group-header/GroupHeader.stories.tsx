import type { Meta, StoryObj } from '@storybook/react-vite'

import { GroupHeader } from './GroupHeader'
import { Text } from '../text/Text'

const meta = {
  title: 'Patrones/GroupHeader',
  component: GroupHeader,
  args: { title: 'Rosario Centro', count: '12 entradas', headingLevel: 3 },
  argTypes: {
    title: { control: 'text' },
    count: { control: 'text', description: 'Ya formateado: el componente no cuenta nada.' },
    headingLevel: {
      control: 'inline-radio',
      options: [2, 3, 4],
      description: 'El nivel correcto depende de qué hay arriba en la página.',
    },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Sale como h2/h3/h4 y no como un span en negrita. Un lector navega por encabezados: es LA forma de saltar entre grupos en una lista de doscientos elementos, y con un span esa navegación no existe.',
      },
    },
  },
} satisfies Meta<typeof GroupHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const EnUnaLista: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-md">
      <GroupHeader title="Rosario Centro" count="2 entradas" />
      <Text size="xs" color="muted">Leche entera · Yerba mate</Text>
      <GroupHeader title="Fisherton" count="1 entrada" />
      <Text size="xs" color="muted">Aceite girasol</Text>
    </div>
  ),
}
