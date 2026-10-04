import type { Meta, StoryObj } from '@storybook/react-vite'

import { ItemRow } from './ItemRow'
import { Badge } from '../badge/Badge'
import { Card } from '../card/Card'

const image =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><rect width="56" height="56" fill="%23f1f5f9"/><circle cx="28" cy="28" r="14" fill="%23cbd5e1"/></svg>'

const meta: Meta<typeof ItemRow> = {
  title: 'Patrones/ItemRow',
  component: ItemRow,
  args: {
    title: 'Leche larga vida liviana La Serenísima 1 L',
    meta: (
      <>
        <span>Lácteos</span>
        <a href="#" className="font-bold">
          Ver en Carrefour
        </a>
      </>
    ),
    imageSrc: image,
    quantity: 5,
    trailing: (
      <Badge intent="success" size="xs" uppercase>
        Cargado
      </Badge>
    ),
  },
  decorators: [
    (Story) => (
      <Card className="max-w-[640px] p-0!">
        <Story />
      </Card>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Todavía no está: la foto se atenúa, el texto se sigue leyendo. */
export const Pendiente: Story = {
  args: {
    muted: true,
    trailing: (
      <Badge intent="neutral" size="xs" uppercase>
        Pendiente
      </Badge>
    ),
  },
}
