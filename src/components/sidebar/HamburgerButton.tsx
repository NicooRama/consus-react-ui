import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export interface HamburgerButtonProps extends ComponentPropsWithoutRef<'button'> {
  /** Estado del menú que controla. Emite `aria-expanded`. */
  expanded?: boolean
  /** Id del elemento que abre/cierra. Emite `aria-controls`. */
  controls?: string
  /** Nombre accesible. */
  label?: string
}

/**
 * Botón de menú.
 *
 * Era un `<div role="button">`: no enfocable ni activable con Enter/Espacio, así
 * que el rol prometía una interacción que no existía — abrir el menú era
 * imposible por teclado. Ahora es un `<button>` con `aria-expanded`, que es lo
 * que comunica si el menú está abierto.
 *
 * Las tres barras se animan a una × cuando `expanded`.
 */
export const HamburgerButton = forwardRef<HTMLButtonElement, HamburgerButtonProps>(
  function HamburgerButton(
    { expanded = false, controls, label = 'Menú', className = '', ...props },
    ref,
  ) {
    const bar = cx(
      'block h-0.5 w-5 rounded-full bg-current',
      'transition-transform duration-[var(--consus-dur-normal)] ease-[var(--consus-ease-standard)]',
    )

    return (
      <button
        ref={ref}
        type="button"
        aria-expanded={expanded}
        aria-controls={controls}
        aria-label={label}
        className={cx(
          'relative flex size-10 shrink-0 cursor-pointer flex-col items-center justify-center gap-1',
          'rounded-md text-current transition-colors hover:bg-[var(--consus-nav-bg-hover)]',
          'touch-target',
          className,
        )}
        {...props}
      >
        <span aria-hidden="true" className={cx(bar, expanded && 'translate-y-1.5 rotate-45')} />
        <span
          aria-hidden="true"
          className={cx(bar, 'transition-opacity', expanded && 'opacity-0')}
        />
        <span aria-hidden="true" className={cx(bar, expanded && '-translate-y-1.5 -rotate-45')} />
      </button>
    )
  },
)
