import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type SummaryRowTone = 'default' | 'success' | 'danger' | 'muted'

export interface SummaryRowProps extends ComponentPropsWithoutRef<'div'> {
  label: ReactNode
  value: ReactNode
  /**
   * `success` para lo que resta (descuentos, envío gratis); `danger` para lo que
   * falta (productos sin stock); `muted` para un valor que todavía no se sabe
   * ("Elegí franja").
   */
  tone?: SummaryRowTone
  /** La fila del total: el valor grande, con una línea arriba que la separa del desglose. */
  total?: boolean
}

/**
 * Una línea del desglose de un resumen de compra: etiqueta a la izquierda, monto a
 * la derecha, alineados por la base para que montos de distinto tamaño queden en
 * el mismo renglón visual.
 */
export const SummaryRow = forwardRef<HTMLDivElement, SummaryRowProps>(function SummaryRow(
  { label, value, tone = 'default', total = false, className = '', ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'flex items-baseline justify-between gap-md',
        total && 'border-t border-line-muted pt-md',
        className,
      )}
      {...props}
    >
      <span className={cx('m-0', total ? 'text-sm font-bold text-fg' : 'text-xs text-fg-muted')}>{label}</span>
      <span
        className={cx(
          'm-0 font-bold',
          total ? 'text-xlg leading-none text-fg' : 'text-xs',
          !total && tone === 'default' && 'text-fg',
          !total && tone === 'success' && 'text-success-fg',
          !total && tone === 'danger' && 'text-danger-fg',
          !total && tone === 'muted' && 'text-fg-subtle',
        )}
      >
        {value}
      </span>
    </div>
  )
})

export interface LineItemProps extends ComponentPropsWithoutRef<'div'> {
  quantity: ReactNode
  name: ReactNode
  /** El total de la línea, no el precio unitario. */
  amount: ReactNode
}

/**
 * Un producto en un resumen de compra: cantidad, nombre y total de la línea.
 *
 * La cantidad va en una pastilla adelante y no como "x5" al final porque es lo
 * primero que se controla al repasar un pedido, y alineada a la izquierda se
 * recorre como una columna.
 */
export const LineItem = forwardRef<HTMLDivElement, LineItemProps>(function LineItem(
  { quantity, name, amount, className = '', ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx('flex items-start gap-sm', className)} {...props}>
      <span className="flex h-[22px] min-w-[28px] flex-none items-center justify-center rounded-sm border border-line-muted bg-canvas px-[6px] text-xs font-bold text-fg-muted">
        {quantity}×
      </span>
      <span className="min-w-0 flex-1 text-xs leading-snug text-fg-muted">{name}</span>
      <span className="flex-none text-xs font-bold text-fg">{amount}</span>
    </div>
  )
})
