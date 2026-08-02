import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'

export type SkeletonPaginationProps = ComponentPropsWithoutRef<'div'>

export const SkeletonPagination = forwardRef<HTMLDivElement, SkeletonPaginationProps>(
  function SkeletonPagination({ className = '', ...props }, ref) {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cx('consus-skeleton h-[30px] w-[350px] max-w-full rounded-md', className)}
        {...props}
      />
    )
  },
)
