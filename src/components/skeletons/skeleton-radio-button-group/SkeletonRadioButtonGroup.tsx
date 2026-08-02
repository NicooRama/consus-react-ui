import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../../utils/cx'
import { SkeletonButton } from '../skeleton-button/SkeletonButton'

export interface SkeletonRadioButtonGroupProps extends ComponentPropsWithoutRef<'div'> {
  buttonWidth?: string
  quantity?: number
}

export const SkeletonRadioButtonGroup = forwardRef<HTMLDivElement, SkeletonRadioButtonGroupProps>(
  function SkeletonRadioButtonGroup(
    { buttonWidth = '125px', quantity = 5, className = '', ...props },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cx('flex flex-wrap gap-1 max-mobile:[&>div]:w-full', className)}
        {...props}
      >
        {Array.from(Array(quantity).keys()).map((index) => (
          <SkeletonButton width={buttonWidth} key={`button${index}`} />
        ))}
      </div>
    )
  },
)
