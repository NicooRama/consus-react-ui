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
  },
} satisfies Meta<typeof RangeDatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  render: () => {
    const [startDate, setStartDate] = useState<Date>(new Date())
    const [endDate, setEndDate] = useState<Date>(new Date())
    return (
      <RangeDatePicker
        startDate={startDate}
        endDate={endDate}
        onStartChange={setStartDate}
        onEndChange={setEndDate}
      />
    )
  },
}
