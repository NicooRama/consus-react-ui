import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../../button/Button'
import { RadioOptionsSlider } from './RadioOptionsSlider'

const meta = {
  title: 'Options Slider/RadioOptionsSlider',
  component: RadioOptionsSlider,
} satisfies Meta<typeof RadioOptionsSlider>

export default meta
type Story = StoryObj<typeof meta>

const options = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight']

export const Default: Story = {
  args: {
    options,
    onChange: () => {},
    render: ({ option, active, onClick }) => (
      <Button key={String(option)} variant="secondary" active={active} onClick={onClick}>
        {String(option)}
      </Button>
    ),
  },
  render: (args) => {
    const [selected, setSelected] = useState<unknown>('One')
    return <RadioOptionsSlider {...args} selected={selected} onChange={setSelected} />
  },
}
