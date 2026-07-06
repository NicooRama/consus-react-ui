import type { Meta, StoryObj } from '@storybook/react-vite'

import { EditButton } from './EditButton'

const meta = {
  title: 'Buttons/EditButton',
  component: EditButton,
} satisfies Meta<typeof EditButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { children: 'Edit' } }
export const IconOnly: Story = {}
export const Circle: Story = { args: { circle: true } }
export const Mini: Story = { args: { mini: true, children: 'Edit' } }
