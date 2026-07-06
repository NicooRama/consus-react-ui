import type { Meta, StoryObj } from '@storybook/react-vite'

import { TrashButton } from './TrashButton'

const meta = {
  title: 'Buttons/TrashButton',
  component: TrashButton,
} satisfies Meta<typeof TrashButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithChildren: Story = { args: { children: 'Delete' } }
