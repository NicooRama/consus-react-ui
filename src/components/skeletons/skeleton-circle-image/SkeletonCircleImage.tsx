import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'

export interface SkeletonCircleImageProps extends ComponentPropsWithoutRef<'div'> {
  size: number
}

export const SkeletonCircleImage = forwardRef<HTMLDivElement, SkeletonCircleImageProps>(
  function SkeletonCircleImage({ size, className = '', style, ...props }, ref) {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cx('consus-skeleton shrink-0 rounded-full', className)}
        style={{ width: size, height: size, minWidth: size, minHeight: size, ...style }}
        {...props}
      />
    )
  },
)
