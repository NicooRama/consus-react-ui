import type { Meta, StoryObj } from '@storybook/react-vite'
import { Switch } from './Switch'

const meta = {
  title: 'Commons/Switch',
  component: Switch,
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    checked: false,
    checkedText: 'Checked',
    unCheckedText: 'Unchecked',
    width: 120,
    onChange: (value) => console.log(value),
  },
}
