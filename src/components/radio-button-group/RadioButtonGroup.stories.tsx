import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioButtonGroup } from './RadioButtonGroup'

const options = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']

const meta = {
  title: 'RadioButton/RadioButtonGroup',
  component: RadioButtonGroup,
} satisfies Meta<typeof RadioButtonGroup<string>>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    options,
    selected: 'Item 1',
    onCheck: (option) => console.log(`Checked: ${option}`),
  },
  argTypes: {
    selected: {
      options,
      control: { type: 'select' },
    },
  },
}
