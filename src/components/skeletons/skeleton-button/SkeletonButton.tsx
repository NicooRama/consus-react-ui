import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'
import { toDimension } from '../skeleton.utils'

export interface SkeletonButtonProps
  extends Omit<ComponentPropsWithoutRef<'div'>, 'width' | 'height'> {
  width?: string | number
  height?: string | number
}

export const SkeletonButton = forwardRef<HTMLDivElement, SkeletonButtonProps>(
  function SkeletonButton({ width = '100%', height = '40px', className = '', style, ...props }, ref) {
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
