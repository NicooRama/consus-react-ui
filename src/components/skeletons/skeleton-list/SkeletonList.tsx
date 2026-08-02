import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'
import { SkeletonPagination } from '../skeleton-pagination/SkeletonPagination'
import { SkeletonCardList } from '../skeleton-card-list/SkeletonCardList'
import { SkeletonInput } from '../skeleton-input/SkeletonInput'

export interface SkeletonListProps extends ComponentPropsWithoutRef<'div'> {
  cardQuantity?: number
  cardWidth: string
  showPagination?: boolean
  showInput?: boolean
}

export const SkeletonList = forwardRef<HTMLDivElement, SkeletonListProps>(function SkeletonList(
  {
    cardQuantity = 8,
    cardWidth,
    showPagination = true,
    showInput = false,
    className = '',
    ...props
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('grid max-w-full grid-cols-1 gap-2 overflow-auto', className)}
      {...props}
    >
      {showInput && <SkeletonInput />}
      <SkeletonCardList quantity={cardQuantity} cardHeight={cardWidth} />
      {showPagination && <SkeletonPagination />}
    </div>
  )
})
