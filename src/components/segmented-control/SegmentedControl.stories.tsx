import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { LabeledControl } from '../labeled-control/LabeledControl'
import { SegmentedControl } from './SegmentedControl'

const meta: Meta<typeof SegmentedControl> = {
  title: 'Patrones/SegmentedControl',
  component: SegmentedControl,
  parameters: {
    docs: {
      description: {
        component:
          'Selector único entre pocas opciones excluyentes, todas a la vista. Con más de cuatro opciones, o etiquetas largas, corresponde un `Select`.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const Demo = ({ variant, fullWidth }: { variant?: 'outline' | 'pill'; fullWidth?: boolean }) => {
  const [value, setValue] = useState('compact')
  return (
    <SegmentedControl
      label="Densidad de la vista"
      variant={variant}
      fullWidth={fullWidth}
      value={value}
      onChange={setValue}
      options={[
        { value: 'compact', label: 'Compacta' },
        { value: 'expanded', label: 'Detallada' },
      ]}
    />
  )
}

export const Outline: Story = { render: () => <Demo /> }
export const Pill: Story = { render: () => <Demo variant="pill" /> }
export const AnchoCompleto: Story = { render: () => <Demo variant="pill" fullWidth /> }

export const ConRotulo: Story = {
  render: () => (
    <LabeledControl label="Vista">
      <Demo />
    </LabeledControl>
  ),
}

export const TresOpciones: Story = {
  render: function TresOpciones() {
    const [value, setValue] = useState('stock')
    return (
      <LabeledControl label="Orden">
        <SegmentedControl
          label="Cómo se ordenan los productos"
          value={value}
          onChange={setValue}
          options={[
            { value: 'stock', label: 'Estado' },
            { value: 'alpha', label: 'A-Z' },
            { value: 'manual', label: 'Mi orden' },
          ]}
        />
      </LabeledControl>
    )
  },
}
