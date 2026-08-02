import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'
import { SkeletonLabel } from '../skeleton-label/SkeletonLabel'

export type SkeletonInputProps = ComponentPropsWithoutRef<'div'>

export const SkeletonInput = forwardRef<HTMLDivElement, SkeletonInputProps>(function SkeletonInput(
  { className = '', ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx(
        'consus-skeleton w-full rounded-md h-[var(--consus-control-h-md)]',
        className,
      )}
      {...props}
    />
  )
})

export interface SkeletonInputWithLabelProps extends ComponentPropsWithoutRef<'div'> {
  labelWidth?: string
}

export const SkeletonInputWithLabel = forwardRef<HTMLDivElement, SkeletonInputWithLabelProps>(
  function SkeletonInputWithLabel({ labelWidth = '100%', ...props }, ref) {
    return (
      <div ref={ref} {...props}>
        <SkeletonLabel width={labelWidth} />
        <SkeletonInput />
      </div>
    )
  },
)
