import type { Meta, StoryObj } from '@storybook/react-vite'

import { SlotTile } from './SlotTile'

const meta: Meta<typeof SlotTile> = {
  title: 'Patrones/SlotTile',
  component: SlotTile,
  args: { label: '15:00 a 18:00', caption: '$3.990' },
  parameters: {
    docs: {
      description: {
        component: 'Una franja horaria con su costo. Sin cupo se muestra deshabilitada en vez de esconderse.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Elegida: Story = { args: { selected: true } }
export const Gratis: Story = { args: { caption: 'Envío gratis', captionTone: 'success' } }
export const SinCupo: Story = { args: { caption: 'Sin cupo', disabled: true } }
