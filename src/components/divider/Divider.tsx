import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import type { ConsusIntent } from '../../utils/types'
import { INTENT_BORDER } from '../../styles/intent'
import { cx } from '../../utils/cx'

export type DividerOrientation = 'horizontal' | 'vertical'

export interface DividerProps extends ComponentPropsWithoutRef<'div'> {
  /** Intención semántica. Sin especificar usa el borde neutro del sistema. */
  intent?: ConsusIntent
  orientation?: DividerOrientation
}

/**
 * Separador visual.
 *
 * `role="separator"` con `aria-orientation`: sin eso es un `<div>` vacío que el
 * lector de pantalla ignora, y se pierde la señal de que hay un corte entre
 * secciones.
 */
export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { className = '', intent, orientation = 'horizontal', ...props },
  ref,
) {
  const isHorizontal = orientation === 'horizontal'

  return (
    <div
      ref={ref}
      role="separator"
      aria-orientation={orientation}
      className={cx(
        isHorizontal ? 'w-full border-b' : 'h-auto border-l',
        intent ? INTENT_BORDER[intent] : 'border-line',
        className,
      )}
      {...props}
    />
  )
})

export const VerticalDivider = forwardRef<HTMLDivElement, DividerProps>(function VerticalDivider(
  props,
  ref,
) {
  return <Divider ref={ref} orientation="vertical" {...props} />
})

export const HorizontalDivider = forwardRef<HTMLDivElement, DividerProps>(
  function HorizontalDivider(props, ref) {
    return <Divider ref={ref} orientation="horizontal" {...props} />
  },
)
