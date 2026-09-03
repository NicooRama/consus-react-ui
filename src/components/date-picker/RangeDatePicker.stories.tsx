import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { RangeDatePicker } from './RangeDatePicker'

const meta = {
  title: 'Date Picker/RangeDatePicker',
  component: RangeDatePicker,
  tags: ['autodocs'],
  args: {
    startDate: new Date(),
    endDate: new Date(),
    onStartChange: () => {},
    onEndChange: () => {},
    disabled: false,
    dateFormat: 'dd/MM/yyyy',
  },
  argTypes: {
    disabled: { control: 'boolean' },
    dateFormat: { control: 'text' },
  },
  /*
   * Mismo motivo que en `DatePicker`: hereda ~100 props de react-datepicker.
   * `inline` no aparece porque el componente lo fuerza en los dos calendarios y
   * el tipo lo saca con `Omit`.
   */
  parameters: {
    controls: { include: ['disabled', 'dateFormat'] },
  },
} satisfies Meta<typeof RangeDatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  render: (args) => {
    // Las fechas viven en el estado: el componente es controlado.
    const [startDate, setStartDate] = useState<Date>(new Date())
    const [endDate, setEndDate] = useState<Date>(new Date())
    return (
      <RangeDatePicker
        {...args}
        startDate={startDate}
        endDate={endDate}
        onStartChange={setStartDate}
        onEndChange={setEndDate}
      />
    )
  },
}
