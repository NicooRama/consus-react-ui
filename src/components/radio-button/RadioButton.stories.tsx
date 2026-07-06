import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioButton } from './RadioButton'

const meta = {
  title: 'RadioButton/RadioButton',
  component: RadioButton,
} satisfies Meta<typeof RadioButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    checked: false,
    children: 'Option',
    onCheck: () => console.log('checked'),
  },
}

export const Checked: Story = {
  args: {
    checked: true,
    children: 'Selected option',
    onCheck: () => console.log('checked'),
  },
}
