import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export const Container = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('flex gap-1', className)} {...props} />
  },
)
