import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from './Input'

const meta = {
  title: 'Inputs/Input',
  component: Input,
  args: { label: 'Email', placeholder: 'you@example.com' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    type: { control: 'inline-radio', options: ['text', 'email', 'password'] },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Required: Story = { args: { required: true, label: 'Full name' } }
export const WithHelper: Story = { args: { helperText: "We'll never share it." } }
export const WithError: Story = { args: { errorText: 'This field is required' } }
export const Password: Story = { args: { label: 'Password', type: 'password', placeholder: '••••••••' } }
export const Masked: Story = {
  args: { label: 'Phone', mask: '(###) ###-####', rawValue: true, placeholder: undefined },
}
