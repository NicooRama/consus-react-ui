import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import type { ConsusIntent } from '../../utils/types'
import { INTENT_BG } from '../../styles/intent'
import { cx } from '../../utils/cx'

export interface ProgressBarProps extends Omit<ComponentPropsWithoutRef<'div'>, 'color'> {
  /** Porcentaje completado (0–100). Los valores mayores se recortan. */
  completed: number
  /** Intención semántica de la porción llena. */
  intent?: ConsusIntent
  /** Nombre accesible de la barra. */
  label?: string
}

/**
 * Barra de progreso.
 *
 * `role="progressbar"` con `aria-valuenow`: sin eso es un par de divs que el
 * lector de pantalla ignora, y el progreso queda como información exclusivamente
 * visual.
 */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(function ProgressBar(
  { intent = 'brand', completed, label, className = '', ...props },
  ref,
) {
  const value = Math.min(Math.max(completed, 0), 100)

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cx('h-2 rounded-full bg-surface-sunken', className)}
      {...props}
    >
      <div
        className={cx(
          'h-full rounded-[inherit] text-right transition-[width] duration-[var(--consus-dur-normal)]',
          INTENT_BG[intent],
        )}
        style={{ width: `${value}%` }}
      />
    </div>
  )
})
