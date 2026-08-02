import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export const Container = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('grid grid-cols-[1fr_auto] items-center gap-2', className)} {...props} />
  },
)
