import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'
import { toDimension } from '../skeleton.utils'

export interface SkeletonCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'height'> {
  height?: string | number
}

export const SkeletonCard = forwardRef<HTMLDivElement, SkeletonCardProps>(function SkeletonCard(
  { height = 'auto', className = '', style, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'consus-skeleton-border rounded-md border p-3 shadow-[var(--consus-shadow-1)]',
        className,
      )}
      style={{ height: toDimension(height), ...style }}
      {...props}
    >
      {children}
    </div>
  )
})
