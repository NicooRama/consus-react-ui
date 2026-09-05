import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { SelectableRow } from './SelectableRow'
import { Text } from '../text/Text'

const meta = {
  title: 'Formularios/SelectableRow',
  component: SelectableRow,
  args: {
    checked: false,
    onCheckedChange: () => {},
    label: 'Marcar Leche entera como conseguida',
    size: 'md',
  },
  argTypes: {
    checked: { control: 'boolean' },
    label: {
      control: 'text',
      description:
        'Nombre accesible. Va aparte del contenido visual, que suele ser una tarjeta entera: concatenar todo eso en el nombre lo vuelve ilegible al escucharlo.',
    },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Contra Checkbox: Checkbox es un control de formulario que vive junto a su etiqueta y se envía. Este marca un ítem de una lista larga que se recorre marcando, así que el objetivo es grande —se toca cientos de veces seguidas— y el estado marcado ATENÚA la fila en vez de resaltarla, porque lo que queda por hacer es lo que hay que ver. Se atenúa y no se tacha: tachar entierra el contenido justo cuando todavía se lo quiere leer para confirmar.',
      },
    },
  },
} satisfies Meta<typeof SelectableRow>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked)
    return (
      <SelectableRow {...args} checked={checked} onCheckedChange={setChecked}>
        <Text size="xs" weight="bold">
          Leche entera 1 L
        </Text>
      </SelectableRow>
    )
  },
}

/** En lista: lo marcado se va al fondo sin desaparecer. */
export const EnLista: Story = {
  parameters: { controls: { disable: true } },
  render: () => {
    const [done, setDone] = useState<Record<string, boolean>>({ 'Yerba mate 500 g': true })
    const items = ['Leche entera 1 L', 'Yerba mate 500 g', 'Aceite girasol 1,5 L']
    return (
      <div className="flex max-w-[360px] flex-col gap-sm">
        {items.map((name) => (
          <SelectableRow
            key={name}
            checked={done[name] === true}
            onCheckedChange={(checked) => setDone((current) => ({ ...current, [name]: checked }))}
            label={'Marcar ' + name + ' como conseguida'}
          >
            <Text size="xs" weight="bold">
              {name}
            </Text>
          </SelectableRow>
        ))}
      </div>
    )
  },
}
