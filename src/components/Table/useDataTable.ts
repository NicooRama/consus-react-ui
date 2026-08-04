'use client'

import { useEffect, useState } from 'react'
import {
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type Row,
  type RowSelectionState,
  type SortingState,
  type Table as ReactTable,
} from '@tanstack/react-table'

export interface UseDataTableOptions<TData> {
  /** Filas. */
  data: TData[]
  /** Definiciones de columna de TanStack. */
  columns: ColumnDef<TData>[]
  /** Paginado del lado del cliente. Default: `true`. */
  paginated?: boolean
  /** Filas por página cuando está paginado. Default: `10`. */
  pageSize?: number
  /** Orden inicial. */
  initialSorting?: SortingState
  /**
   * El orden lo resuelve el servidor.
   *
   * Con `true` la tabla NO reordena las filas: solo mantiene el estado y avisa
   * por `onSortingChange` para que el consumidor vuelva a pedir los datos.
   */
  manualSorting?: boolean
  /** Se llama con el estado de orden, incluida la primera vez tras montar. */
  onSortingChange?: (sorting: SortingState) => Promise<void> | void
  /** Habilita la selección de filas. */
  enableRowSelection?: boolean
  onRowSelectionChange?: (selectedRows: RowSelectionState) => void
  /**
   * Propiedad que identifica a la fila cuando hay selección.
   *
   * Sin esto la fila se identifica por su índice, que es lo correcto para datos
   * sin id: forzar `getRowId` a una propiedad inexistente le daba a TODAS las
   * filas la misma key (`"undefined"`).
   */
  rowIdProperty?: string
  /** Devuelve si una fila puede expandirse. */
  getRowCanExpand?: (row: Row<TData>) => boolean
}

/**
 * Arma la instancia de TanStack con los defaults de Consus — orden, búsqueda
 * global y paginado del lado del cliente — y es dueña del estado de orden,
 * filtro y selección.
 *
 * Se llama en el consumidor y la instancia se le pasa tanto a `<Table>` como a
 * `<TableToolbar>`: así el toolbar puede vivir fuera de la tabla, en el layout
 * que le convenga a la pantalla, compartiendo una única fuente de verdad.
 *
 *     const table = useDataTable({ data, columns })
 *
 *     <TableToolbar table={table} />
 *     <Table table={table} isLoading={loading} />
 */
export function useDataTable<TData>({
  data,
  columns,
  paginated = true,
  pageSize = 10,
  initialSorting = [],
  manualSorting = false,
  onSortingChange,
  enableRowSelection,
  onRowSelectionChange,
  rowIdProperty,
  getRowCanExpand,
}: UseDataTableOptions<TData>): ReactTable<TData> {
  const [sorting, setSorting] = useState<SortingState>(initialSorting)
  const [globalFilter, setGlobalFilter] = useState('')
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter, rowSelection },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    manualSorting,
    enableRowSelection,
    getRowCanExpand,
    getRowId: rowIdProperty
      ? (row) => String((row as Record<string, unknown>)[rowIdProperty])
      : undefined,
    getCoreRowModel: getCoreRowModel(),
    // Con `manualSorting` el modelo ordenado no se usa: pedirlo igual solo
    // agrega trabajo por render.
    getSortedRowModel: manualSorting ? undefined : getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getPaginationRowModel: paginated ? getPaginationRowModel() : undefined,
    initialState: paginated ? { pagination: { pageSize } } : undefined,
  })

  /*
   * Los avisos salen por efecto y no desde el setter: el setter de TanStack
   * recibe un updater, así que ahí todavía no se conoce el estado resultante.
   * Dispara también en el montaje, que es lo que le permite a una tabla con
   * `manualSorting` hacer el primer fetch con el orden inicial ya aplicado.
   */
  useEffect(() => {
    onSortingChange?.(sorting)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sorting])

  useEffect(() => {
    onRowSelectionChange?.(rowSelection)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowSelection])

  return table
}
