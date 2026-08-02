import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'
import { SkeletonButton } from '../skeleton-button/SkeletonButton'

export interface SkeletonButtonListProps extends ComponentPropsWithoutRef<'div'> {
  quantity: number
  width?: string
  height?: string
}

export const SkeletonButtonList = forwardRef<HTMLDivElement, SkeletonButtonListProps>(
  function SkeletonButtonList(
    { quantity, width = '100%', height = '40px', className = '', ...props },
    ref,
  ) {
    return (
      <div ref={ref} className={cx('flex flex-wrap gap-1', className)} {...props}>
        {Array.from(Array(quantity).keys()).map((index) => (
          <SkeletonButton key={`skeletonButtonList-${index}`} width={width} height={height} />
        ))}
      </div>
    )
  },
)
