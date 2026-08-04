'use client'

import type { ReactNode } from 'react'
import type { Table as ReactTable } from '@tanstack/react-table'

import { cx } from '../../utils/cx'
import { SearchInput } from '../input/search-input/SearchInput'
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
  const initialValue = (table.getState().globalFilter as string | undefined) ?? ''
  const filtered = table.getFilteredRowModel().rows.length
  const total = table.getCoreRowModel().rows.length

  return (
    <div
      data-testid="tableToolbar"
      className={cx('flex flex-wrap items-center justify-between gap-2', className)}
    >
      {/* El ancho va en un wrapper: el `className` de `<Input>` viaja al `<input>`,
          no al frame que lo envuelve. */}
      <div className="min-w-56 max-w-80 flex-1">
        <SearchInput
          initialValue={initialValue}
          onValueChange={(value) => table.setGlobalFilter(value)}
          placeholder={placeholder}
          aria-label={placeholder}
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
