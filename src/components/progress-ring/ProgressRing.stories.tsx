import type { Meta, StoryObj } from '@storybook/react-vite'

import { ProgressRing } from './ProgressRing'

const meta = {
  title: 'Datos/ProgressRing',
  component: ProgressRing,
  args: { value: 9, max: 12, size: 'md', label: 'Avance del registro', hideValue: false },
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 12, step: 1 } },
    max: { control: { type: 'number', min: 1 } },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    label: {
      control: 'text',
      description: 'Qué se está midiendo. Obligatorio: «63%» sin sujeto no dice nada.',
    },
    hideValue: { control: 'boolean', description: 'Oculta el número; el ARIA lo conserva.' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Dibuja el arco con conic-gradient en vez de un SVG con stroke-dasharray: una sola declaración, escala sin recalcular y hereda los tokens. Bajá el valor a 1 con max en 200 para ver el piso del 3% — sin él, el anillo se vería vacío justo cuando el usuario acaba de conseguir su primer avance.',
      },
    },
  },
} satisfies Meta<typeof ProgressRing>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Tamanos: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-md">
      <ProgressRing value={3} max={12} size="sm" label="Avance" />
      <ProgressRing value={7} max={12} size="md" label="Avance" />
      <ProgressRing value={11} max={12} size="lg" label="Avance" />
      <ProgressRing value={64} size="xl" label="Avance" />
    </div>
  ),
}

/** Terminado, el arco pasa a verde: lleno en color de marca se lee igual que uno a medio camino. */
export const Terminado: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-md">
      <ProgressRing value={97} size="xl" label="Abriendo el checkout" />
      <ProgressRing value={100} size="xl" intent="success" label="Abriendo el checkout" />
    </div>
  ),
}

/** El piso del 3%: en cero no se dibuja nada, porque mentiría sobre haber empezado. */
export const AvanceMinimo: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex items-center gap-md">
      <ProgressRing value={0} max={200} label="Sin empezar" />
      <ProgressRing value={1} max={200} label="Primer avance" />
    </div>
  ),
}
