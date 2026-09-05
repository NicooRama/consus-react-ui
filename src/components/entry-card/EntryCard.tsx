import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface EntryDetailRow {
  id: string
  /** Columna izquierda: dónde, cuál, de quién. Se trunca si no entra. */
  label: ReactNode
  /** Chips de condición que califican a esta fila. */
  chips?: ReactNode
  /** Columna del medio: el cómo. No se trunca. */
  meta?: ReactNode
  /** Columna derecha: el número que se compara entre filas. */
  value?: ReactNode
}

export interface EntryCardProps extends Omit<ComponentPropsWithoutRef<'article'>, 'title'> {
  /** Miniatura. */
  media?: ReactNode
  title: ReactNode
  /** Identificador corto al lado del título: un SKU, un número de catálogo. */
  code?: ReactNode
  /**
   * El mejor dato, arriba de todo.
   *
   * Es el titular: lo que contesta la pregunta del usuario sin bajar a la
   * tabla. Sin él, la tarjeta obliga a leer todas las filas para sacar la misma
   * conclusión que estaba en la primera.
   */
  headline?: ReactNode
  headlineMeta?: ReactNode
  /** El detalle. Se muestran las primeras y el resto se pliega. */
  rows?: EntryDetailRow[]
  /** Control de selección a la izquierda del media. */
  leading?: ReactNode
  /** Pie: una nota, una alternativa, un enlace. */
  footer?: ReactNode
  /** Atenúa la tarjeta sin ocultarla. Para lo ya resuelto. */
  muted?: boolean
  headingLevel?: 2 | 3 | 4
}

/**
 * Tarjeta de entrada de un catálogo.
 *
 * ─── Titular arriba, detalle abajo ───────────────────────────────────────────
 * Las dos zonas contestan preguntas distintas. El titular contesta "¿cuál es la
 * mejor opción?" de un vistazo; la tabla contesta "¿por qué?" para quien quiera
 * verificar. Mezclarlas obliga a leer todo para sacar la conclusión.
 *
 * ─── Las filas son una grilla de tres columnas ───────────────────────────────
 * `1fr auto auto`: solo la primera cede. Así los números de la derecha quedan
 * alineados entre filas y se pueden comparar en vertical, que es todo el
 * sentido de ponerlos en una tabla. Con flex, cada fila alinearía distinto
 * según el largo de su etiqueta.
 *
 * ─── `<article>` ─────────────────────────────────────────────────────────────
 * Cada tarjeta se sostiene sola fuera del contexto de la grilla, y un lector
 * puede saltar de una a la siguiente sin recorrer las filas de la anterior.
 */
export const EntryCard = forwardRef<HTMLElement, EntryCardProps>(function EntryCard(
  {
    media,
    title,
    code,
    headline,
    headlineMeta,
    rows = [],
    leading,
    footer,
    muted = false,
    headingLevel = 3,
    className = '',
    ...props
  },
  ref,
) {
  const Heading = `h${headingLevel}` as const

  return (
    <article
      ref={ref}
      className={cx(
        'flex flex-col overflow-hidden rounded-xl border bg-surface shadow-1',
        'transition-opacity duration-[var(--consus-dur-fast)]',
        muted ? 'border-success-line opacity-70' : 'border-line-muted opacity-100',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-3.5 p-3.5">
        {leading !== undefined && <span className="flex-none">{leading}</span>}
        {media !== undefined && <span className="flex-none">{media}</span>}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex items-center gap-sm">
            <Heading className="m-0 text-md font-bold tracking-[-0.01em]">{title}</Heading>
            {code !== undefined && (
              <span className="text-xxs font-bold tabular-nums text-fg-subtle">{code}</span>
            )}
          </span>
          {headline !== undefined && (
            <span className="flex min-w-0 items-center gap-[7px]">
              <span className="truncate rounded-md bg-brand-soft px-2 py-0.5 text-xxs font-bold text-brand-fg">
                {headline}
              </span>
              {headlineMeta !== undefined && (
                <span className="text-xxs font-semibold whitespace-nowrap text-fg-subtle">
                  {headlineMeta}
                </span>
              )}
            </span>
          )}
        </div>
      </div>

      {rows.length > 0 && (
        <div className="flex flex-col px-3.5 pb-3">
          {rows.map((row) => (
            <span
              key={row.id}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-2.5 border-t border-line-muted py-[7px]"
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span className="truncate text-xs font-semibold">{row.label}</span>
                {row.chips}
              </span>
              <span className="text-xxs font-semibold whitespace-nowrap text-fg-subtle">
                {row.meta}
              </span>
              <span className="min-w-8 text-right text-xxs font-bold tabular-nums">{row.value}</span>
            </span>
          ))}
        </div>
      )}

      {footer !== undefined && (
        <div className="flex items-center gap-sm border-t border-line-muted px-3.5 py-2.5">
          {footer}
        </div>
      )}
    </article>
  )
})
