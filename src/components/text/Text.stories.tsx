import type { Meta, StoryObj } from '@storybook/react-vite'

import { Text } from './Text'

const meta: Meta<typeof Text> = {
  title: 'Typography/Text',
  component: Text,
  args: { children: 'The quick brown fox', size: 'md', weight: 'regular', color: 'solid' },
  argTypes: {
    size: { control: 'select', options: ['xxs', 'xs', 'sm', 'md', 'lg', 'xlg', 'xxlg', 'xxxlg'] },
    weight: { control: 'inline-radio', options: ['light', 'regular', 'semiBold', 'bold'] },
    color: {
      control: 'select',
      options: ['solid', 'fade', 'muted', 'subtle', 'inverse', 'on-solid', 'disabled'],
    },
    tag: { control: 'select', options: ['p', 'h1', 'h2', 'h3', 'span', 'div', 'label'] },
    align: { control: 'inline-radio', options: ['left', 'center', 'right', 'justify'] },
    leading: { control: 'select', options: ['none', 'tight', 'snug', 'normal', 'relaxed'] },
    lines: { control: 'select', options: [undefined, 1, 2, 3, 4] },
    uppercase: { control: 'boolean' },
    underline: { control: 'boolean' },
    truncate: { control: 'boolean' },
    pretty: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Desde v5.1 las props se resuelven a CLASES y no a un objeto `style`. Un estilo inline le gana a cualquier clase, así que antes `className` no podía pisar el tamaño, el color ni la alineación — ni siquiera desde el CSS del contenedor padre.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const LOREM =
  'Café instantáneo La Virginia clásico 170 g, un nombre de producto suficientemente largo como para envolver en más de dos renglones dentro de una tarjeta angosta.'

export const Body: Story = {}
export const Fade: Story = { args: { color: 'fade' } }
export const Themed: Story = { args: { intent: 'brand', weight: 'semiBold' } }

export const Escala: Story = {
  render: () => (
    <div className="flex flex-col gap-sm">
      {(['xxxlg', 'xxlg', 'xlg', 'lg', 'md', 'sm', 'xs', 'xxs'] as const).map((size) => (
        <div key={size} className="flex items-baseline gap-lg">
          <Text tag="span" size="xxs" color="subtle" className="w-[60px] font-mono">
            {size}
          </Text>
          <Text size={size}>Compará precios entre súpers</Text>
        </div>
      ))}
    </div>
  ),
}

export const Colores: Story = {
  render: () => (
    <div className="flex flex-col gap-xs">
      {(['solid', 'muted', 'subtle', 'disabled'] as const).map((color) => (
        <Text key={color} color={color}>
          color=&quot;{color}&quot;
        </Text>
      ))}
      <div className="mt-sm rounded-lg bg-inverse p-sm">
        <Text color="inverse">color=&quot;inverse&quot; sobre bg-inverse</Text>
      </div>
      <div className="rounded-lg bg-brand-solid p-sm">
        <Text color="on-solid">color=&quot;on-solid&quot; sobre bg-brand-solid</Text>
      </div>
    </div>
  ),
}

export const Recorte: Story = {
  name: 'lines / truncate',
  parameters: {
    docs: {
      description: {
        story:
          'Reemplaza al `className="line-clamp-2"` escrito a mano. `line-clamp` convierte al elemento en un `-webkit-box`, que deja de centrar su propio contenido: por eso el alto reservado de un título de tarjeta va en el contenedor y no en el `Text`.',
      },
    },
  },
  render: () => (
    <div className="flex w-[320px] flex-col gap-md">
      <div>
        <Text size="xxs" color="subtle">
          truncate
        </Text>
        <Text truncate>{LOREM}</Text>
      </div>
      {([1, 2, 3] as const).map((lines) => (
        <div key={lines}>
          <Text size="xxs" color="subtle">
            lines={lines}
          </Text>
          <Text lines={lines}>{LOREM}</Text>
        </div>
      ))}
    </div>
  ),
}

export const ClassNameGana: Story = {
  name: 'className le gana a las props',
  parameters: {
    docs: {
      description: {
        story:
          'Este era el bug: con las props resueltas a `style`, ninguna de estas tres clases tenía efecto. Es la razón por la que había `!important` en el código de los consumidores.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-sm">
      <Text size="xs" className="text-lg">
        size=&quot;xs&quot; + className=&quot;text-lg&quot; → se ve grande
      </Text>
      <Text color="solid" className="text-danger-fg">
        color=&quot;solid&quot; + className=&quot;text-danger-fg&quot; → se ve rojo
      </Text>
      <div className="w-[320px] rounded-lg border border-line-muted p-sm [&_p]:text-center">
        <Text>El contenedor le pone text-center a sus párrafos, y ahora sí baja</Text>
      </div>
    </div>
  ),
}
