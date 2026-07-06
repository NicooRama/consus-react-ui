import type { Meta, StoryObj } from '@storybook/react-vite'

import { PlusButton } from './PlusButton'

const meta = {
  title: 'Buttons/PlusButton',
  component: PlusButton,
} satisfies Meta<typeof PlusButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'Add' } }
export const IconOnly: Story = {}
