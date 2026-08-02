import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'
import { SkeletonSquare } from '../skeleton-square/SkeletonSquare'
import { SkeletonCard } from '../skeleton-card/SkeletonCard'

export interface SkeletonSquareCardProps extends ComponentPropsWithoutRef<'div'> {
  height: string
}

export const SkeletonSquareCard = forwardRef<HTMLDivElement, SkeletonSquareCardProps>(
  function SkeletonSquareCard({ height, className = '', ...props }, ref) {
    return (
      <SkeletonCard ref={ref} height={height} className={cx('p-0', className)} {...props}>
        <SkeletonSquare />
      </SkeletonCard>
    )
  },
)
