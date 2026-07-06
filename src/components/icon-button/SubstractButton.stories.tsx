import type { Meta, StoryObj } from '@storybook/react-vite'

import { SubstractButton } from './SubstractButton'

const meta = {
  title: 'Buttons/SubstractButton',
  component: SubstractButton,
} satisfies Meta<typeof SubstractButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'Substract' } }
export const IconOnly: Story = {}
