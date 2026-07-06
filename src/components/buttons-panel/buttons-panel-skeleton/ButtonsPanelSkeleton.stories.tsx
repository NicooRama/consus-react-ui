import type { Meta, StoryObj } from '@storybook/react-vite'

import { ButtonsPanelSkeleton } from './ButtonsPanelSkeleton'

const meta = {
  title: 'Commons/ButtonsPanelSkeleton',
  component: ButtonsPanelSkeleton,
  args: {
    showDetails: false,
    showEdit: true,
    showRemove: true,
  },
} satisfies Meta<typeof ButtonsPanelSkeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
