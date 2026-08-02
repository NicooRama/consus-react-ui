import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface ButtonWrapperProps extends ComponentPropsWithoutRef<'button'> {
  /** Ocupa todo el ancho y hereda la alineación de texto del padre. */
  inherit?: boolean
  children?: ReactNode
}

/** Un  sin chrome — para cuando hace falta la semántica de botón y nada más. */
export const ButtonWrapper = forwardRef<HTMLButtonElement, ButtonWrapperProps>(
  function ButtonWrapper(
    { children, className = '', inherit = false, type = 'button', ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        className={cx(
          'cursor-pointer border-none bg-transparent p-0',
          inherit && 'inherit w-full text-inherit',
          className,
        )}
        {...props}
      >
        {children}
      </button>
    )
  },
)
