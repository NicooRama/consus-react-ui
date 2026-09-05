'use client'

import type { ReactNode } from 'react'
import type { Table as ReactTable } from '@tanstack/react-table'

import { cx } from '../../utils/cx'
import { SearchField } from '../search-field/SearchField'
import { Text } from '../text/Text'

export interface TableToolbarProps<TData> {
  /** Instancia creada con `useDataTable`, compartida con `<Table>`. */
  table: ReactTable<TData>
  /** Placeholder del buscador. */
  placeholder?: string
  /** Texto del contador. Recibe las filas visibles y las totales. */
  resultsLabel?: (filtered: number, total: number) => string
  /** Acciones a la derecha del contador (exportar, "Nuevo", filtros…). */
  children?: ReactNode
  /** Oculta el contador de resultados. */
  hideResultCount?: boolean
  className?: string
}

const defaultResultsLabel = (filtered: number) =>
  filtered === 1 ? '1 resultado' : `${filtered} resultados`

/**
 * Barra de búsqueda de la tabla: buscador global + contador de resultados en vivo.
 *
 * Lee y escribe el filtro global de la instancia compartida, así que puede ir en
 * cualquier lado del layout del consumidor — arriba de la tabla, en un header
 * sticky, dentro de una card — sin dejar de estar sincronizado.
 */
export function TableToolbar<TData>({
  table,
  placeholder = 'Buscar…',
  resultsLabel = defaultResultsLabel,
  children,
  hideResultCount = false,
  className,
}: TableToolbarProps<TData>) {
  /*
   * El valor sale del estado de la tabla, no de un `useState` local.
   *
   * `SearchField` es controlado, así que hay que darle un `value`. Duplicarlo en
   * el toolbar crearía dos fuentes de verdad: quien llame a `setGlobalFilter`
   * desde afuera (un chip de filtro, restaurar una vista guardada) movería la
   * tabla y dejaría el input mostrando lo viejo.
   */
  const query = (table.getState().globalFilter as string | undefined) ?? ''
  const filtered = table.getFilteredRowModel().rows.length
  const total = table.getCoreRowModel().rows.length

  return (
    <div
      data-testid="tableToolbar"
      className={cx('flex flex-wrap items-center justify-between gap-2', className)}
    >
      {/* El ancho va en un wrapper: el `className` de `<SearchField>` viaja al
          `<input>`, no al frame que lo envuelve. */}
      <div className="min-w-56 max-w-80 flex-1">
        <SearchField
          value={query}
          onChange={(value) => table.setGlobalFilter(value)}
          placeholder={placeholder}
        />
      </div>
      <div className="flex items-center gap-2">
        {!hideResultCount && (
          /*
           * `aria-live`: el contador es la única señal de que la búsqueda hizo
           * algo. Sin esto, quien no ve la tabla escribe y no recibe respuesta.
           */
          <Text size="xxs" color="fade" aria-live="polite">
            {resultsLabel(filtered, total)}
          </Text>
        )}
        {children}
      </div>
    </div>
  )
}
