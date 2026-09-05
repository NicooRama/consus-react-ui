import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import type { ConsusIntent } from '../../utils/types'

export interface StatusChipProps extends ComponentPropsWithoutRef<'span'> {
  intent?: ConsusIntent
  /**
   * Ícono. Es lo que hace que el chip no dependa del color.
   *
   * Con seis intents y chips de 10px, la única diferencia entre "de día" y
   * "de noche" sería el tinte — y a ese tamaño, con daltonismo o en escala de
   * grises, no hay ninguna.
   */
  icon?: ReactNode
  children: ReactNode
}

const TINTS: Record<ConsusIntent, string> = {
  brand: 'bg-brand-soft text-brand-fg',
  neutral: 'bg-neutral-soft text-neutral-fg',
  success: 'bg-success-soft text-success-fg',
  warning: 'bg-warning-soft text-warning-fg',
  danger: 'bg-danger-soft text-danger-fg',
  info: 'bg-info-soft text-info-fg',
}

/**
 * Chip mínimo de condición.
 *
 * ─── Contra `Badge` ──────────────────────────────────────────────────────────
 * `Badge` es el estado de una entidad ("Sin stock", "Al día") y se lee solo.
 * Este es una condición que califica a OTRA cosa: aparece pegado a un dato y no
 * tiene sentido sin él ("$3.160 · con tarjeta", "Ruta 32 · de noche"). Por eso
 * es más chico, no lleva borde y nunca va suelto en una fila.
 *
 * Es un `<span>` y no un botón: informa, no filtra. Lo que filtra es
 * `ToggleChip`.
 */
export const StatusChip = forwardRef<HTMLSpanElement, StatusChipProps>(function StatusChip(
  { intent = 'neutral', icon, children, className = '', ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx(
        'inline-flex flex-none items-center gap-[3px] rounded-[5px] px-1.5 py-px',
        'text-[10px] font-bold whitespace-nowrap',
        TINTS[intent],
        className,
      )}
      {...props}
    >
      {icon !== undefined && <span aria-hidden="true">{icon}</span>}
      {children}
    </span>
  )
})
