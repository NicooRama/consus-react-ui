import type { Meta, StoryObj } from '@storybook/react-vite'

import { SkeletonButton } from './skeleton-button/SkeletonButton'
import { SkeletonButtonList } from './skeleton-button-list/SkeletonButtonList'
import { SkeletonCard } from './skeleton-card/SkeletonCard'
import { SkeletonCircleImage } from './skeleton-circle-image/SkeletonCircleImage'
import { SkeletonInputWithLabel } from './skeleton-input/SkeletonInput'
import { SkeletonText } from './skeleton-text/SkeletonText'
import { SkeletonPagination } from './skeleton-pagination/SkeletonPagination'
import { SkeletonRadioButtonGroup } from './skeleton-radio-button-group/SkeletonRadioButtonGroup'
import { SkeletonList } from './skeleton-list/SkeletonList'

const meta = {
  title: 'Feedback/Skeletons',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Gallery: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 480 }}>
      <SkeletonText width="60%" size="lg" />
      <SkeletonButton width="180px" />
      <SkeletonButtonList quantity={3} width="120px" />
      <SkeletonCircleImage size={48} />
      <SkeletonInputWithLabel labelWidth="40%" />
      <SkeletonCard height="120px" />
      <SkeletonRadioButtonGroup quantity={4} />
      <SkeletonPagination />
    </div>
  ),
}

export const List: Story = {
  render: () => <SkeletonList cardQuantity={4} cardWidth="80px" showInput />,
}
