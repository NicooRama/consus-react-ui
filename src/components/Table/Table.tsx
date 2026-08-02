'use client'

import { Fragment, useEffect, useMemo, useState, type ReactElement } from 'react'
import {
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable,
  type Cell,
  type ColumnDef,
  type Row,
  type RowSelectionState,
  type SortingState,
} from '@tanstack/react-table'

import { cx } from '../../utils/cx'
import { useTableDimensions } from './useTableDimensions'
import { TableLoader } from './TableLoader'
import { Text } from '../text/Text'
import { type SortOrderType } from './SortOrder/SortOrder'
import { TableCellHeader } from './TableCellHeader/TableCellHeader'
import {
  TableCell,
  type TableCellAlign,
  type TableCellProps,
  type TableCellVerticalAlign,
} from './TableCell/TableCell'

/**
 * Extra, Consus-specific fields that can be attached to a tanstack `ColumnDef`
 * to drive cell/header rendering. All optional — a plain `ColumnDef<TData>`
 * remains a valid column.
 */
export interface TableColumnExtras<TData> {
  align?: TableCellAlign
  verticalAlign?: TableCellVerticalAlign
  width?: string
  className?: string
  /** Returns extra props to spread onto the rendered `TableCell` for this cell. */
  meta?: (cell: Cell<TData, unknown>) => Partial<TableCellProps>
}

export type TableColumn<TData> = ColumnDef<TData> & TableColumnExtras<TData>

export interface TableProps<TData> {
  messages?: unknown
  data: TData[]
  columns: ColumnDef<TData>[]
  loading?: boolean
  lockLeftColumn?: boolean
  lockRightColumn?: boolean
  hideHeader?: boolean
  loadingHeight?: number
  onSortingChange?: (sortingState: SortingState) => Promise<void> | void
  renderExpandedRowComponent?: (props: { row: Row<TData> }) => ReactElement
  className?: string
  allowRowSelection?: boolean
  onRowSelectionChange?: (selectedRows: RowSelectionState) => void
  selectRowProperty?: string
  emptyElementsText?: string
  initialSorting?: SortingState
}

/*
 * `border-collapse: separate` + `border-spacing: 0` en vez de `collapse`: es lo
 * que permite que el `border-radius` del contenedor recorte las celdas. Con
 * `collapse` los bordes de las celdas se fusionan y desbordan las esquinas.
 */
const TABLE_CLASS = cx(
  'w-full overflow-auto border-separate border-spacing-0',
  'rounded-md border border-line-muted bg-surface',
  '[&_tr:last-child_td]:border-b-0',
  '[&_td]:border-r [&_th]:border-r [&_td]:border-line-muted [&_th]:border-line-muted',
  '[&_td:last-child]:border-r-0 [&_th:last-child]:border-r-0',
)

const sortingStatus = (sorting: SortingState, accessorKey: string): SortOrderType => {
  const sort = sorting.find((s) => s.id === accessorKey)
  if (!sort) return 'default'
  return sort.desc ? 'desc' : 'asc'
}

/** Reads the Consus-specific extras off a column definition in a typed way. */
const columnExtras = <TData,>(columnDef: ColumnDef<TData>): TableColumnExtras<TData> =>
  columnDef as TableColumnExtras<TData>

export const Table = <TData,>({
  data,
  columns,
  loading = false,
  loadingHeight,
  hideHeader = false,
  allowRowSelection,
  renderExpandedRowComponent,
  onSortingChange,
  onRowSelectionChange,
  selectRowProperty,
  emptyElementsText = 'No hay elementos para mostrar',
  initialSorting = [],
  className,
}: TableProps<TData>) => {
  const [sorting, setSorting] = useState<SortingState>(initialSorting || [])
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const { ref, height: tbodyHeight } = useTableDimensions(data)
  const expandable = !!renderExpandedRowComponent
  const getRowCanExpand = () => expandable

  const table = useReactTable({
    data,
    columns,
    getRowCanExpand,
    state: {
      sorting,
      rowSelection,
    },
    manualSorting: true,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    onSortingChange: setSorting,
    enableRowSelection: allowRowSelection,
    onRowSelectionChange: setRowSelection,
    getRowId: (row) => String((row as Record<string, unknown>)[selectRowProperty || 'id']),
  })

  useEffect(() => {
    onSortingChange && onSortingChange(sorting)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sorting])

  useEffect(() => {
    onRowSelectionChange && onRowSelectionChange(rowSelection)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowSelection])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const rowModel = useMemo(() => table.getRowModel(), [data, columns])

  const headers = table.getFlatHeaders()

  return (
    <div data-testid="table" className={className}>
      <table className={TABLE_CLASS}>
        {!hideHeader && (
          <thead>
            <tr>
              {headers.map((header) => {
                const extras = columnExtras(header.column.columnDef)
                const accessorKey =
                  (header.column.columnDef as { accessorKey?: string }).accessorKey ||
                  header.column.columnDef.id ||
                  header.column.id
                return (
                  <TableCellHeader
                    key={header.id}
                    enableSorting={header.column.columnDef.enableSorting}
                    align={extras.align}
                    sortType={sortingStatus(sorting, accessorKey)}
                    onClick={
                      header.column.columnDef.enableSorting
                        ? header.column.getToggleSortingHandler()
                        : () => {}
                    }
                    width={extras.width}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </TableCellHeader>
                )
              })}
            </tr>
          </thead>
        )}
        <tbody ref={ref}>
          {loading ? (
            <TableLoader height={loadingHeight || tbodyHeight} />
          ) : rowModel?.rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className="p-4 text-center">
                <Text size="xs" textAlign="center" color="fade">
                  {emptyElementsText}
                </Text>
              </td>
            </tr>
          ) : (
            rowModel?.rows.map((row) => (
              <Fragment key={row.id}>
                <tr>
                  {row.getVisibleCells().map((cell) => {
                    const extras = columnExtras(cell.column.columnDef)
                    const extraProps = extras.meta ? extras.meta(cell) : {}
                    return (
                      <TableCell
                        key={cell.id}
                        {...extraProps}
                        verticalAlign={extras.verticalAlign}
                        align={extras.align}
                        className={extras.className}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    )
                  })}
                </tr>

                {row.getIsExpanded() && renderExpandedRowComponent?.({ row })}
              </Fragment>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
