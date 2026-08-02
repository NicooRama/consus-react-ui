import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
  children?: ReactNode
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(function Container(
  { children, className = '', ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx('mx-auto my-3 max-w-[1128px] px-3', className)} {...props}>
      {children}
    </div>
  )
})
