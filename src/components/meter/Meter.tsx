import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'
import type { ConsusIntent } from '../../utils/types'
import { INTENT_BG } from '../../styles/intent'

export interface MeterProps extends Omit<ComponentPropsWithoutRef<'div'>, 'role'> {
  value: number
  max?: number
  intent?: ConsusIntent
  /**
   * Nombre accesible. Obligatorio: una barra sin rótulo es una forma de color de
   * la que el lector no puede decir nada.
   */
  label: string
  /** Cómo se lee el valor en voz alta: "3 de 5 unidades". */
  valueText?: string
  thickness?: number
}

/**
 * Cuánto hay de lo que debería haber.
 *
 * ─── Por qué `meter` y no `progressbar` ──────────────────────────────────────
 * `progressbar` es una tarea avanzando hacia su fin — una carga, un guardado —
 * y se espera que llegue al 100% sola. Esto es una MEDICIÓN dentro de un rango
 * conocido: cuánto stock queda contra la meta, cuánto del presupuesto se usó. No
 * avanza sola y puede bajar. Para eso está `ProgressBar` en esta misma librería;
 * elegir mal hace que el lector anuncie un progreso que nunca termina.
 *
 * ─── El color no alcanza ─────────────────────────────────────────────────────
 * `intent` tiñe la barra, pero el estado que representa tiene que estar también
 * en texto al lado. Una barra roja y una amarilla son la misma barra para quien
 * no distingue esos colores (WCAG 1.4.1).
 */
export const Meter = forwardRef<HTMLDivElement, MeterProps>(function Meter(
  {
    value,
    max = 100,
    intent = 'brand',
    label,
    valueText,
    thickness = 5,
    className = '',
    style,
    ...props
  },
  ref,
) {
  /* Fuera de rango la barra se recorta en vez de desbordar: una meta bajada a
     menos de lo que ya hay es un caso normal, no un error que deba romper el
     layout. */
  const safeMax = max > 0 ? max : 1
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100))

  return (
    <div
      ref={ref}
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuetext={valueText}
      className={cx('w-full overflow-hidden rounded-full bg-canvas', className)}
      style={{ height: `${thickness}px`, ...style }}
      {...props}
    >
      <div
        className={cx('h-full rounded-full transition-[width]', INTENT_BG[intent])}
        style={{ width: `${percent}%` }}
      />
    </div>
  )
})
