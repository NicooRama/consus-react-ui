import { forwardRef } from 'react'

import { cx } from '../../../utils/cx'
import { SkeletonText, type SkeletonTextProps } from '../skeleton-text/SkeletonText'

export interface SkeletonLabelProps extends SkeletonTextProps {
  width?: string | number
}

export const SkeletonLabel = forwardRef<HTMLDivElement, SkeletonLabelProps>(
  function SkeletonLabel({ width = '100%', className = '', ...props }, ref) {
    return <SkeletonText ref={ref} width={width} className={cx('mb-0.5', className)} {...props} />
  },
)
