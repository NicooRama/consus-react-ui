import type { Meta, StoryObj } from '@storybook/react-vite'

import { Card } from '../card/Card'
import { AutoGrid } from './AutoGrid'

const meta: Meta<typeof AutoGrid> = {
  title: 'Patrones/AutoGrid',
  component: AutoGrid,
  args: { minItemWidth: 280, mode: 'fill', gap: 'md' },
  argTypes: {
    minItemWidth: {
      control: { type: 'range', min: 120, max: 480, step: 20 },
      description: 'Ancho mínimo de columna antes de que la grilla suelte una.',
    },
    mode: { control: 'inline-radio', options: ['fill', 'fit'] },
    gap: {
      control: 'select',
      options: ['xxs', 'xs', 'sm', 'md', 'lg', 'xlg', 'x1', 'x2'],
    },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Grilla responsive sin un solo breakpoint: la cantidad de columnas la decide el ancho DISPONIBLE, no el del viewport. Achica el panel de la story para verlo.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const Item = ({ n }: { n: number }) => (
  <Card as="div" padding="none">
    <div className="p-md text-sm text-fg-muted">Item {n}</div>
  </Card>
)

/** Movés `minItemWidth` y `mode` desde el panel y la grilla se reacomoda. */
export const Default: Story = {
  render: (args) => (
    <AutoGrid {...args}>
      {Array.from({ length: 8 }).map((_, i) => (
        <Item key={i} n={i + 1} />
      ))}
    </AutoGrid>
  ),
}

export const ItemsAnchos: Story = {
  render: () => (
    <AutoGrid minItemWidth={340}>
      {Array.from({ length: 6 }).map((_, i) => (
        <Item key={i} n={i + 1} />
      ))}
    </AutoGrid>
  ),
}

export const ModoFit: Story = {
  name: 'mode="fit" (reparte el sobrante)',
  render: () => (
    <AutoGrid minItemWidth={280} mode="fit">
      {Array.from({ length: 2 }).map((_, i) => (
        <Item key={i} n={i + 1} />
      ))}
    </AutoGrid>
  ),
}
