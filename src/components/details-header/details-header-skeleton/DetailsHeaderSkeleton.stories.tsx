import type { Meta, StoryObj } from '@storybook/react-vite'

import { DetailsHeaderSkeleton } from './DetailsHeaderSkeleton'

const meta = {
  title: 'Details/DetailsHeader/DetailsHeaderSkeleton',
  component: DetailsHeaderSkeleton,
} satisfies Meta<typeof DetailsHeaderSkeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    showDetails: true,
    showEdit: true,
    showRemove: true,
  },
}
