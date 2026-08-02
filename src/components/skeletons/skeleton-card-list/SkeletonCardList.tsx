import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'
import { SkeletonPagination } from '../skeleton-pagination/SkeletonPagination'
import { SkeletonCard } from '../skeleton-card/SkeletonCard'

export interface SkeletonCardListProps extends ComponentPropsWithoutRef<'div'> {
  quantity?: number
  cardHeight?: string
}

export const SkeletonCardList = forwardRef<HTMLDivElement, SkeletonCardListProps>(
  function SkeletonCardList({ quantity = 7, cardHeight = '100px', className = '', ...props }, ref) {
    return (
      <div ref={ref} className={cx('grid grid-cols-1 gap-2', className)} {...props}>
        {Array.from(Array(quantity).keys()).map((index) => (
          <SkeletonCard height={cardHeight} key={`card${index}`} />
        ))}
        <SkeletonPagination />
      </div>
    )
  },
)
