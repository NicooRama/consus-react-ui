import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { DatePicker } from './DatePicker'

const meta = {
  title: 'Date Picker/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  args: { onChange: () => {} },
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  render: () => {
    const [selected, setSelected] = useState<Date>(new Date())
    return <DatePicker selected={selected} onChange={setSelected} inline />
  },
}
