import { type ReactNode } from 'react'

import { cx } from '../../utils/cx'

const BUTTON_CLASS = cx(
  'flex h-[32px] w-[32px] flex-none cursor-pointer items-center justify-center rounded-lg border',
  'border-line bg-surface text-fg transition-colors hover:border-brand-line hover:text-brand-fg',
  'disabled:cursor-default disabled:border-line-disabled disabled:text-fg-disabled',
  'disabled:hover:border-line-disabled disabled:hover:text-fg-disabled',
)

const MinusIcon = (): ReactNode => (
  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
    <path d="M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const PlusIcon = (): ReactNode => (
  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export interface QuantityStepperProps {
  quantity: number
  onAdd: () => void
  onSubtract: () => void
  /**
   * `spread` reparte el contador a lo ancho, para el pie de una tarjeta en
   * grilla. `compact` lo deja del tamaño de su contenido, para una fila de lista.
   */
  layout?: 'spread' | 'compact'
  /** Piso del contador: 0 para lo que hay, 1 para una cantidad a pedir. */
  min?: number
  max?: number
  /**
   * Qué se está contando. Va al `aria-label` de cada botón: sin esto, una grilla
   * de seis productos le ofrece al lector seis "Sumar" idénticos.
   */
  label?: string
  /** El cambio todavía se está guardando. */
  updating?: boolean
  /** Tiñe el número. El estado que pide algo se lee ahí, no solo en un chip. */
  quantityClassName?: string
  className?: string
}

/**
 * El contador de unidades de un item.
 *
 * ─── Por qué los botones NO se deshabilitan mientras se guarda ───────────────
 * El guardado va con debounce justamente para poder tocar varias veces seguidas;
 * bloquear los botones a mitad de camino se comería los clicks del medio. El
 * número es estado local, así que responde al toque aunque el pedido siga
 * viajando, y `aria-busy` es lo que informa que todavía no está confirmado.
 *
 * `aria-live="polite"` en el número: al tocar un botón, el foco se queda en el
 * botón y el lector no anunciaría el valor nuevo. Con la región viva, cada
 * cambio se lee sin robar el foco.
 */
export const QuantityStepper = ({
  quantity,
  onAdd,
  onSubtract,
  layout = 'spread',
  min = 0,
  max,
  label,
  updating = false,
  quantityClassName = '',
  className = '',
}: QuantityStepperProps): ReactNode => {
  const suffix = label ? ` de ${label}` : ''

  return (
    <div
      aria-busy={updating}
      className={cx(
        'flex items-center gap-sm',
        layout === 'spread' && 'w-full justify-between',
        className,
      )}
    >
      <button
        type="button"
        onClick={onSubtract}
        disabled={quantity <= min}
        aria-label={`Restar${suffix}`}
        data-testid="quantity-stepper-subtract"
        className={BUTTON_CLASS}
      >
        <MinusIcon />
      </button>
      <p
        aria-live="polite"
        className={cx(
          'min-w-[34px] text-center text-lg font-bold leading-none',
          quantityClassName,
        )}
      >
        {quantity}
      </p>
      <button
        type="button"
        onClick={onAdd}
        disabled={max !== undefined && quantity >= max}
        aria-label={`Sumar${suffix}`}
        data-testid="quantity-stepper-add"
        className={BUTTON_CLASS}
      >
        <PlusIcon />
      </button>
    </div>
  )
}
