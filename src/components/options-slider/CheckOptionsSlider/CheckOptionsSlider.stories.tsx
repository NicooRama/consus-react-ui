import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../../button/Button'
import { CheckOptionsSlider } from './CheckOptionsSlider'

const meta = {
  title: 'Options Slider/CheckOptionsSlider',
  component: CheckOptionsSlider,
} satisfies Meta<typeof CheckOptionsSlider>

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
    const [selecteds, setSelecteds] = useState<unknown[]>(['One'])
    return <CheckOptionsSlider {...args} selecteds={selecteds} onChange={setSelecteds} />
  },
}
