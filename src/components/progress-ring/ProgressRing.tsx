import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from 'react'

import { cx } from '../../utils/cx'

export type ProgressRingSize = 'sm' | 'md' | 'lg' | 'xl'

/** De qué color va el arco. `success` para cuando terminó: el anillo lleno en marca se lee igual que uno a medio camino. */
export type ProgressRingIntent = 'brand' | 'success' | 'info' | 'warning' | 'danger'

export interface ProgressRingProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  value: number
  max?: number
  size?: ProgressRingSize
  /**
   * Qué se está midiendo. Es el nombre accesible de la barra de progreso.
   *
   * Obligatorio: "63%" sin sujeto no dice nada, y un anillo no tiene texto que
   * lo explique alrededor.
   */
  label: string
  /** Oculta el porcentaje del centro. El valor sigue en el ARIA. */
  hideValue?: boolean
  intent?: ProgressRingIntent
}

const SIZES: Record<ProgressRingSize, { outer: string; inner: string; text: string }> = {
  sm: { outer: 'size-8', inner: 'size-6', text: 'text-[9px]' },
  md: { outer: 'size-[42px]', inner: 'size-8', text: 'text-[11px]' },
  lg: { outer: 'size-14', inner: 'size-11', text: 'text-xs' },
  /* El protagonista de una pantalla de espera: el número se lee de lejos. */
  xl: { outer: 'size-24', inner: 'size-20', text: 'text-lg' },
}

const ARC: Record<ProgressRingIntent, string> = {
  brand: 'var(--consus-bg-brand-solid)',
  success: 'var(--consus-bg-success-solid)',
  info: 'var(--consus-bg-info-solid)',
  warning: 'var(--consus-bg-warning-solid)',
  danger: 'var(--consus-bg-danger-solid)',
}

/**
 * Anillo de progreso.
 *
 * ─── Por qué `conic-gradient` y no un SVG ────────────────────────────────────
 * Un arco en SVG necesita `stroke-dasharray` calculado contra la circunferencia
 * y un `rotate(-90deg)` para arrancar arriba. El gradiente cónico es una sola
 * declaración, escala sin recalcular nada y hereda los colores de los tokens
 * directamente.
 *
 * ─── El mínimo del 3% ────────────────────────────────────────────────────────
 * Con 1 de 200, el arco real mide medio grado y no se ve: el anillo parecería
 * vacío justo cuando el usuario acaba de conseguir su primer avance. El piso
 * miente un poco sobre la geometría para no mentir sobre el estado.
 *
 * El número del centro NO reemplaza al ARIA: se puede ocultar, y el anillo
 * sigue anunciándose como `progressbar` con su valor.
 */
export const ProgressRing = forwardRef<HTMLDivElement, ProgressRingProps>(function ProgressRing(
  { value, max = 100, size = 'md', label, hideValue = false, intent = 'brand', className = '', ...props },
  ref,
) {
  const safeMax = max > 0 ? max : 1
  const clamped = Math.min(Math.max(value, 0), safeMax)
  const pct = Math.round((clamped / safeMax) * 100)
  const drawn = pct === 0 ? 0 : Math.max(pct, 3)
  const dims = SIZES[size]

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuetext={`${pct}%`}
      className={cx('inline-flex flex-none items-center justify-center rounded-full', dims.outer, className)}
      style={
        {
          background: `conic-gradient(${ARC[intent]} ${drawn}%, var(--consus-border-muted) 0)`,
        } as CSSProperties
      }
      {...props}
    >
      <span
        className={cx(
          'inline-flex items-center justify-center rounded-full bg-surface font-bold',
          dims.inner,
          dims.text,
        )}
      >
        {!hideValue && `${pct}%`}
      </span>
    </div>
  )
})
