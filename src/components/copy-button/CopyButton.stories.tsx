import type { Meta, StoryObj } from '@storybook/react-vite'

import { CopyButton } from './CopyButton'

const meta: Meta<typeof CopyButton> = {
  title: 'Componentes/CopyButton',
  component: CopyButton,
  args: { value: '6ac2718b167091950ea1e360', mono: true },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/** Lo que se muestra no tiene por qué ser lo que se copia. */
export const ConTexto: Story = {
  args: { value: 'https://stocke.ar/ordenes/ORD-BNEAEE', mono: false, children: 'ORD-BNEAEE' },
}
