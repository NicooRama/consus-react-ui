import type { Meta, StoryObj } from '@storybook/react-vite'

import { Overline } from './Overline'

const meta: Meta<typeof Overline> = {
  title: 'Patrones/Overline',
  component: Overline,
  args: { children: 'Vista' },
  parameters: {
    docs: {
      description: {
        component:
          'El rótulo chico que nombra al control o al dato que tiene al lado. No es contenido: es la etiqueta de otra cosa, y por eso se puede saltear al leer.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const EnContexto: Story = {
  render: () => (
    <div className="flex flex-col gap-md">
      <Overline>Vista</Overline>
      <Overline>Ordenar por</Overline>
      <Overline>Última vez</Overline>
      <Overline>Comparar</Overline>
    </div>
  ),
}
