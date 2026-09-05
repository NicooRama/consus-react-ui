import type { Meta, StoryObj } from '@storybook/react-vite'

import { ContextSwitcher } from './ContextSwitcher'

const meta = {
  title: 'Navegación/ContextSwitcher',
  component: ContextSwitcher,
  args: { eyebrow: 'Sucursal', value: 'Rosario — Centro' },
  argTypes: {
    eyebrow: {
      control: 'text',
      description: 'Qué eje se cambia. Sin él se ve un nombre suelto y no se entiende de qué.',
    },
    value: { control: 'text' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Contra un Select: un select cambia un dato del formulario, esto cambia qué está mirando toda la pantalla. Se ve distinto a propósito — si pareciera un campo más, nadie entendería por qué cambió el resto. Acá está solo el disparador: con pocos contextos va un Menu, con muchos un Combobox con búsqueda, y en mobile un BottomSheet.',
      },
    },
  },
} satisfies Meta<typeof ContextSwitcher>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ConLogo: Story = {
  args: {
    eyebrow: 'Espacio',
    value: 'Consus',
    media: (
      <span className="grid size-7 place-items-center rounded-md bg-brand-solid text-xs font-bold text-fg-on-brand-solid">
        C
      </span>
    ),
  },
}
