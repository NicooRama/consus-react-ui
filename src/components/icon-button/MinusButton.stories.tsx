import type { Meta, StoryObj } from '@storybook/react-vite'

import { MinusButton } from './MinusButton'

const meta = {
  title: 'Buttons/MinusButton',
  component: MinusButton,
} satisfies Meta<typeof MinusButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'Remove' } }
export const IconOnly: Story = {}
