import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'
import { toDimension } from '../skeleton.utils'

export interface SkeletonSquareProps
  extends Omit<ComponentPropsWithoutRef<'div'>, 'width' | 'height'> {
  width?: string | number
  height?: string | number
}

export const SkeletonSquare = forwardRef<HTMLDivElement, SkeletonSquareProps>(
  function SkeletonSquare({ width = '100%', height = '100%', className = '', style, ...props }, ref) {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cx('consus-skeleton rounded-md', className)}
        style={{ width: toDimension(width), height: toDimension(height), ...style }}
        {...props}
      />
    )
  },
)
