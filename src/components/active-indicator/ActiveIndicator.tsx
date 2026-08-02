import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export interface ActiveIndicatorProps extends ComponentPropsWithoutRef<'div'> {
  /** Renderiza el indicador en su estado activo. */
  active?: boolean
}

/**
 * Barra vertical que marca el elemento activo de una lista.
 *
 * Es puramente decorativa: `aria-hidden` porque el estado activo ya lo comunica
 * el control al que acompaña (`aria-current`, `aria-selected`). Anunciarlo dos
 * veces es ruido.
 */
export const ActiveIndicator = forwardRef<HTMLDivElement, ActiveIndicatorProps>(
  function ActiveIndicator({ active = false, className = '', ...props }, ref) {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cx(
          'my-0.5 ms-0.5 h-full w-1 rounded-full',
          /*
           * Ternario y no dos clases sueltas: entre `bg-transparent` y
           * `bg-brand-solid` gana la que Tailwind emite más abajo en la hoja
           * (`bg-transparent`), no la que está última en el string. Emitiendo
           * una sola no hay conflicto que resolver.
           */
          active ? 'active bg-brand-solid' : 'bg-transparent',
          className,
        )}
        data-testid="active-indicator-test"
        {...props}
      />
    )
  },
)
