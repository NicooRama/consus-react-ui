import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export interface LoaderProps extends ComponentPropsWithoutRef<'div'> {
  /** Diámetro del spinner en px. */
  size?: number
  /** Centra el spinner horizontalmente en su contenedor. */
  center?: boolean
  /** Texto que anuncia el lector de pantalla. */
  label?: string
}

/**
 * Spinner de carga.
 *
 * `role="status"` con texto oculto: un spinner es una señal puramente visual, y
 * sin región viva quien usa lector de pantalla no percibe que algo esté pasando.
 */
export const Loader = forwardRef<HTMLDivElement, LoaderProps>(function Loader(
  { size = 36, center = true, label = 'Cargando', className = '', ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      role="status"
      className={cx(center && 'center flex w-full justify-center', className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="loader animate-spin rounded-full border-4 border-line-muted border-l-brand-solid"
        style={{ width: size, height: size }}
      />
      <span className="sr-only">{label}</span>
    </div>
  )
})
