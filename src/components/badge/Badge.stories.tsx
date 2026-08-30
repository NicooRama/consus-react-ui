import type { Meta, StoryObj } from '@storybook/react-vite'

import { Text } from '../text/Text'
import { Badge } from './Badge'

const meta: Meta<typeof Badge> = {
  title: 'Feedback/Badge',
  component: Badge,
  args: { children: 'Al día', intent: 'neutral' },
  argTypes: {
    intent: {
      control: 'select',
      options: ['neutral', 'brand', 'success', 'warning', 'danger', 'info'],
    },
    variant: { control: 'inline-radio', options: ['soft', 'solid', 'outline'] },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md'] },
    shape: { control: 'inline-radio', options: ['pill', 'rounded'] },
    bordered: { control: 'boolean' },
    dot: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component: 'Etiqueta de ESTADO, no interactiva. Si necesita click o quitarse, es un Tag.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const INTENTS = ['neutral', 'brand', 'success', 'warning', 'danger', 'info'] as const

export const Default: Story = {}

export const Intents: Story = {
  render: () => (
    <div className="flex flex-wrap gap-sm">
      {INTENTS.map((intent) => (
        <Badge key={intent} intent={intent}>
          {intent}
        </Badge>
      ))}
    </div>
  ),
}

export const Enfasis: Story = {
  render: () => (
    <div className="flex flex-col gap-sm">
      {(['soft', 'solid', 'outline'] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-sm">
          <Text tag="span" size="xxs" color="subtle" className="w-[60px] font-mono">
            {variant}
          </Text>
          {INTENTS.map((intent) => (
            <Badge key={intent} intent={intent} variant={variant}>
              {intent}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
}

export const Tamanos: Story = {
  render: () => (
    <div className="flex items-center gap-sm">
      {(['xs', 'sm', 'md'] as const).map((size) => (
        <Badge key={size} size={size} intent="success">
          {size}
        </Badge>
      ))}
    </div>
  ),
}

export const PastillaEmbebida: Story = {
  name: 'xs + rounded + bordered: la pastilla embebida',
  parameters: {
    docs: {
      description: {
        story:
          'El ahorro en el encabezado de una tarjeta, una promo al pie de una fila de precio. El tamaño xs no lleva padding vertical —el alto lo da el interlineado— para no desalinear el renglón donde vive, y bordered le devuelve el contorno cuando el fondo de abajo ya está teñido.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-md">
      <div className="flex items-center gap-xs">
        <Text tag="span" size="xxs" color="subtle">
          170 g
        </Text>
        <Badge intent="success" size="xs" shape="rounded" bordered>
          −18%
        </Badge>
      </div>
      <div className="flex w-fit items-center gap-xs rounded-lg border border-success-line bg-success-soft p-sm">
        <Text tag="span" size="sm" weight="bold" intent="success">
          $3.160
        </Text>
        <Badge intent="brand" size="xs" shape="rounded" bordered>
          2x1 los martes
        </Badge>
      </div>
    </div>
  ),
}

export const LegacyV4: Story = {
  name: 'Nombres de v4 (siguen andando)',
  render: () => (
    <div className="flex flex-wrap gap-sm">
      {(['default', 'information', 'pending', 'success', 'warning', 'error'] as const).map((v) => (
        <Badge key={v} variant={v}>
          {v}
        </Badge>
      ))}
    </div>
  ),
}

export const ConPunto: Story = { args: { dot: true, intent: 'success', children: 'Activo' } }
