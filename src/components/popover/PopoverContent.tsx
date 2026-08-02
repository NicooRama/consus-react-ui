import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface PopoverContentProps extends ComponentPropsWithoutRef<'div'> {
  children?: ReactNode
}

/** Cuerpo de un {@link Popover}, debajo de su encabezado. */
export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  function PopoverContent({ children, className = '', ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx(
          'rounded-b-md border border-t-0 border-line bg-surface-raised p-2 text-xxs text-fg',
          className,
        )}
        {...props}
      >
        {children}
      </div>
    )
  },
)
