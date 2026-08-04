import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown, faArrowUp, faSort } from '@fortawesome/free-solid-svg-icons'

import { cx } from '../../../utils/cx'
import type { SortOrderType } from '../SortOrder/SortOrder'

export type TableCellHeaderAlign = 'left' | 'center' | 'right'

export interface TableCellHeaderProps
  extends Omit<ComponentPropsWithoutRef<'th'>, 'align' | 'width'> {
  enableSorting?: boolean
  focus?: boolean
  children?: ReactNode
  sortType?: SortOrderType
  align?: TableCellHeaderAlign
  width?: string
}

const ALIGN: Record<TableCellHeaderAlign, string> = {
  left: 'justify-start text-left',
  center: 'justify-center text-center',
  right: 'justify-end text-right',
}

/** `aria-sort` solo es válido en la columna que está ordenando ahora mismo. */
const ARIA_SORT: Record<SortOrderType, 'ascending' | 'descending' | 'none'> = {
  asc: 'ascending',
  desc: 'descending',
  default: 'none',
}

const SORT_ICON = { asc: faArrowUp, desc: faArrowDown, default: faSort } as const

/** Se anuncia junto al nombre de la columna para que el orden actual sea audible. */
const SORT_LABEL: Record<SortOrderType, string> = {
  asc: 'ordenado ascendente',
  desc: 'ordenado descendente',
  default: 'sin ordenar',
}

/**
 * Celda de encabezado.
 *
 * ─── Qué se arregló ──────────────────────────────────────────────────────────
 *  · Faltaba `scope="col"`: sin eso el lector no puede asociar cada celda con el
 *    encabezado de su columna, que es lo único que hace navegable una tabla.
 *  · Faltaba `aria-sort`: no había forma de saber por qué columna está ordenado.
 *  · El `onClick` vivía en el `<th>`. Un `th` no es focusable, así que ordenar
 *    era imposible por teclado salvo por el rebote accidental del click desde el
 *    `IconButton` que había adentro.
 *  · Ese `IconButton` ahora es un icono decorativo dentro del botón de orden:
 *    un `<button>` dentro de otro `<button>` es HTML inválido.
 */
export const TableCellHeader = forwardRef<HTMLTableCellElement, TableCellHeaderProps>(
  function TableCellHeader(
    {
      children,
      enableSorting,
      sortType = 'default',
      align = 'left',
      width,
      focus: _focus,
      className = '',
      onClick,
      ...props
    },
    ref,
  ) {
    const content = (
      <>
        {/* Mayúsculas + tracking: el encabezado tiene que leerse como etiqueta de
            columna y no competir con el contenido de las celdas, que es el dato
            que importa. Por eso también va en `fg-muted` y no en `fg`. */}
        <span className="text-xxs font-semibold uppercase tracking-wider text-fg-muted">
          {children}
        </span>
        {enableSorting && (
          <>
            <FontAwesomeIcon
              icon={SORT_ICON[sortType]}
              aria-hidden="true"
              className={cx(
                'ms-1 size-2.5',
                sortType === 'default' ? 'text-fg-subtle' : 'text-brand-fg',
              )}
            />
            <span className="sr-only">({SORT_LABEL[sortType]})</span>
          </>
        )}
      </>
    )

    return (
      <th
        ref={ref}
        scope="col"
        data-testid="tableCellHeader"
        // `aria-sort` se declara solo en la columna activa: ponerlo en todas
        // haría que el lector anuncie "sin ordenar" en cada encabezado.
        aria-sort={enableSorting && sortType !== 'default' ? ARIA_SORT[sortType] : undefined}
        style={width ? { width } : undefined}
        /*
         * El fondo va en el `<th>` y no en el `<thead>`: con
         * `border-collapse: separate` (lo que permite recortar las esquinas del
         * contenedor) el `thead` no pinta detrás de las celdas.
         */
        className={cx('bg-surface-sunken border-b border-line-muted', className)}
        {...props}
      >
        {enableSorting ? (
          <button
            type="button"
            onClick={onClick as unknown as React.MouseEventHandler<HTMLButtonElement>}
            className={cx(
              'flex w-full cursor-pointer items-center gap-0.5 px-4 py-3',
              'transition-colors duration-[var(--consus-dur-fast)] hover:bg-neutral-plain-hover',
              ALIGN[align],
            )}
          >
            {content}
          </button>
        ) : (
          <div className={cx('flex items-center gap-0.5 px-4 py-3', ALIGN[align])}>{content}</div>
        )}
      </th>
    )
  },
)
