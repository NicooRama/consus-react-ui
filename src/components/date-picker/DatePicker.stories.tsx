import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { DatePicker } from './DatePicker'

const meta = {
  title: 'Date Picker/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  args: { onChange: () => {}, inline: true, showTimeSelect: false, disabled: false, dateFormat: 'dd/MM/yyyy' },
  argTypes: {
    inline: { control: 'boolean', description: 'Calendario siempre visible, sin popover.' },
    showTimeSelect: { control: 'boolean' },
    disabled: { control: 'boolean' },
    dateFormat: { control: 'text' },
    placeholderText: { control: 'text' },
  },
  /*
   * `DatePicker` reexporta ~100 props de react-datepicker. Con el panel completo
   * es imposible encontrar nada, así que se listan solo las que se tocan de
   * verdad — el resto sigue documentado en la tabla de Docs.
   */
  parameters: {
    controls: { include: ['inline', 'showTimeSelect', 'disabled', 'dateFormat', 'placeholderText'] },
  },
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  render: (args) => {
    // La fecha vive en el estado: el componente es controlado.
    const [selected, setSelected] = useState<Date>(new Date())
    return <DatePicker {...args} selected={selected} onChange={setSelected} />
  },
}
