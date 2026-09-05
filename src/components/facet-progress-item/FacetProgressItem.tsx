import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface FacetProgressItemProps
  extends Omit<ComponentPropsWithoutRef<'button'>, 'value' | 'name'> {
  /** Nombre de la faceta: una zona, una categoría, un estado. */
  name: ReactNode
  /** Cuántos de cuántos. Es el numerador de la barra. */
  value: number
  total: number
  /** Está aplicada como filtro. */
  active?: boolean
  /** Texto del contador. Por defecto `"3/12"`. */
  formatCount?: (value: number, total: number) => string
}

const defaultFormat = (value: number, total: number) => `${value}/${total}`

/**
 * Faceta de filtro que además muestra su propio avance.
 *
 * ─── Las dos cosas a la vez ──────────────────────────────────────────────────
 * Filtra y mide. Sirve cuando la pregunta del usuario no es "¿qué hay en esta
 * zona?" sino "¿dónde me falta?": el contador y la barra contestan eso ANTES de
 * hacer click, así que no hay que entrar a cada faceta para descubrirlo.
 *
 * ─── La barra no es el control ───────────────────────────────────────────────
 * Mide 3px y es `aria-hidden`. Lo clickeable es la tarjeta entera; la barra es
 * una repetición gráfica del contador, que es el dato de verdad. Si la barra
 * fuera el objetivo, el área táctil quedaría en tres píxeles de alto.
 *
 * El estado aplicado sale por `aria-pressed`, no solo por el color de fondo.
 */
export const FacetProgressItem = forwardRef<HTMLButtonElement, FacetProgressItemProps>(
  function FacetProgressItem(
    { name, value, total, active = false, formatCount = defaultFormat, className = '', ...props },
    ref,
  ) {
    const pct = total > 0 ? Math.round((Math.min(value, total) / total) * 100) : 0

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={active}
        className={cx(
          'flex w-[154px] cursor-pointer flex-col gap-[7px] rounded-lg border px-2.5 pt-2.5 pb-2.5 text-left',
          'transition-colors duration-[var(--consus-dur-fast)]',
          active
            ? 'border-brand-solid bg-brand-soft text-brand-fg'
            : 'border-line-muted bg-surface text-fg-muted hover:border-line-strong hover:text-fg',
          className,
        )}
        {...props}
      >
        <span className="flex items-center justify-between gap-sm">
          <span className="text-xs font-bold">{name}</span>
          <span className="text-xxs font-bold tabular-nums opacity-70">
            {formatCount(value, total)}
          </span>
        </span>
        <span aria-hidden="true" className="block h-[3px] w-full overflow-hidden rounded-sm bg-line-muted">
          <span className="block h-full bg-brand-solid" style={{ width: `${pct}%` }} />
        </span>
      </button>
    )
  },
)
