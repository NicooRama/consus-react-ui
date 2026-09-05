import type { Meta, StoryObj } from '@storybook/react-vite'

import { PullToRefresh } from './PullToRefresh'
import { Text } from '../text/Text'

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

const meta = {
  title: 'Móvil/PullToRefresh',
  component: PullToRefresh,
  args: {
    onRefresh: () => sleep(1400),
    idleLabel: 'Actualizar',
    loadingLabel: 'Actualizando…',
    doneLabel: 'Actualizado recién',
  },
  argTypes: {
    idleLabel: { control: 'text' },
    loadingLabel: { control: 'text' },
    doneLabel: { control: 'text', description: 'Tocá de nuevo el botón confirmado para reiniciar.' },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Es un botón, no solo un gesto: el pull-to-refresh nativo no existe con teclado, no se anuncia y en escritorio no hay nada que tirar. El estado «actualizado» existe porque refrescar una lista que no cambió no da ninguna señal de que haya pasado algo, y el usuario vuelve a tirar.',
      },
    },
  },
} satisfies Meta<typeof PullToRefresh>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="max-w-[320px]">
      <PullToRefresh {...args}>
        <div className="flex flex-col gap-sm pt-sm">
          {['Leche entera', 'Yerba mate', 'Aceite girasol'].map((name) => (
            <Text key={name} size="xs">
              {name}
            </Text>
          ))}
        </div>
      </PullToRefresh>
    </div>
  ),
}

/** Si la promesa falla vuelve al estado inicial: lo único que importa es poder reintentar. */
export const ConError: Story = {
  parameters: { controls: { disable: true } },
  args: {
    onRefresh: async () => {
      await sleep(900)
      throw new Error('sin red')
    },
  },
}
