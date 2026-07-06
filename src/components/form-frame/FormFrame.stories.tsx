import type { Meta, StoryObj } from '@storybook/react-vite'

import { FormFrame } from './FormFrame'
import { icons } from '../icon/icons'

const meta = {
  title: 'Layout/FormFrame',
  component: FormFrame,
  args: {
    icon: icons.user,
    color: 'primary.normal',
    children: 'Form content goes here.',
  },
  argTypes: {
    color: { control: 'text' },
  },
} satisfies Meta<typeof FormFrame>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Success: Story = {
  args: { icon: icons.check, color: 'success.normal' },
}
