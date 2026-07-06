import type { Meta, StoryObj } from '@storybook/react-vite'

import { DetailsTitleHeaderSkeleton } from './DetailsTitleHeaderSkeleton'

const meta = {
  title: 'Details/DetailsTitleHeader/DetailsTitleHeaderSkeleton',
  component: DetailsTitleHeaderSkeleton,
} satisfies Meta<typeof DetailsTitleHeaderSkeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    titleWidth: 150,
    subTitleWidth: 50,
  },
}
