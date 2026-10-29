'use client'

import { Fragment, type KeyboardEvent, type ReactElement } from 'react'
import {
  faAngleLeft,
  faAngleRight,
  faAnglesLeft,
  faAnglesRight,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  flexRender,
  type Cell,
  type ColumnDef,
  type Row,
  type RowData,
  type RowSelectionState,
  type SortingState,
  type Table as ReactTable,
} from '@tanstack/react-table'

import { cx } from '../../utils/cx'
import { Button } from '../button/Button'
import { Text } from '../text/Text'
import { TableCell, type TableCellProps } from './TableCell/TableCell'
import { TableCellHeader } from './TableCellHeader/TableCellHeader'
import { TableLoader } from './TableLoader'
import { useDataTable } from './useDataTable'
import { useTableDimensions } from './useTableDimensions'

export type ColumnAlign = 'left' | 'center' | 'right'
export type ColumnVerticalAlign = 'top' | 'middle' | 'bottom'

/**
 * Se extiende el `meta` por columna de TanStack para que cualquier definición
 * pueda declarar cómo se ve su columna:
 *
 *     { accessorKey: 'total', header: 'Total', meta: { align: 'right' } }
 *
 * Va en `meta` y no en props de `<Table>` porque es información de la COLUMNA:
 * una prop `alignments={['left','right',…]}` obliga a mantener dos listas en
 * paralelo y se desincroniza apenas se agrega una columna en el medio.
 */
declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    /** Alineación horizontal del encabezado y las celdas. Default: `left`. */
    align?: ColumnAlign
    /** Alineación vertical de las celdas. Default: `middle`. */
    verticalAlign?: ColumnVerticalAlign
    /** Ancho de la columna, como valor CSS (`'120px'`, `'20%'`). */
    width?: string
    /** Clases extra para las celdas de la columna. */
    className?: string
    /** Props extra para la `TableCell` de esta celda, calculadas por fila. */
    cellProps?: (cell: Cell<TData, unknown>) => Partial<TableCellProps>
  }
}

/**
 * @deprecated Los extras ahora viven en `meta` (ver la extensión de arriba).
 * Se siguen leyendo del nivel superior de la columna por compatibilidad.
 */
export interface TableColumnExtras<TData> {
  align?: ColumnAlign
  verticalAlign?: ColumnVerticalAlign
  width?: string
  className?: string
  meta?: (cell: Cell<TData, unknown>) => Partial<TableCellProps>
}

/** @deprecated Usar `ColumnDef<TData>` con `meta`. */
export type TableColumn<TData> = Omit<ColumnDef<TData>, 'meta'> & TableColumnExtras<TData>

export interface TableProps<TData> {
  /**
   * Instancia de TanStack creada con `useDataTable`.
   *
   * Es la forma recomendada: con la instancia afuera, `<TableToolbar>`, un
   * contador de resultados o un botón de exportar pueden vivir en cualquier
   * parte del layout leyendo el mismo estado, sin que la tabla tenga que
   * publicarlo por contexto.
   */
  table?: ReactTable<TData>

  /**
   * Filas, cuando no se pasa `table`.
   *
   * `<Table data columns />` sigue funcionando: internamente arma la instancia
   * con `useDataTable`. Lo que NO se puede con esta forma es compartir el estado
   * con el toolbar — para eso hay que subir la instancia al consumidor.
   */
  data?: TData[]
  /** Columnas, cuando no se pasa `table`. */
  columns?: ColumnDef<TData>[]

  /** Muestra el loader en lugar de las filas. */
  isLoading?: boolean
  /** Mensaje cuando no hay filas. */
  emptyMessage?: string
  /** Se llama al hacer click (o Enter/Espacio) sobre una fila. */
  onRowClick?: (row: TData) => void

  /** Oculta el `<thead>`. */
  hideHeader?: boolean
  /** Alto fijo del loader. Sin esto usa el alto que tenía el `<tbody>`. */
  loadingHeight?: number
  /** Fila extra que se renderiza debajo de una fila expandida. */
  renderExpandedRowComponent?: (props: { row: Row<TData> }) => ReactElement
  className?: string

  /* ---- Opciones que solo aplican a la forma `data` + `columns` ------------ */

  /** Paginado del lado del cliente. Default: `false` en esta forma. */
  paginated?: boolean
  /** Filas por página. Default: `10`. */
  pageSize?: number
  initialSorting?: SortingState
  /** Presente ⇒ el orden lo resuelve el servidor (`manualSorting`). */
  onSortingChange?: (sortingState: SortingState) => Promise<void> | void
  allowRowSelection?: boolean
  onRowSelectionChange?: (selectedRows: RowSelectionState) => void
  selectRowProperty?: string

  /* ---- Compatibilidad v5 -------------------------------------------------- */

  /** @deprecated Usar `isLoading`. */
  loading?: boolean
  /** @deprecated Usar `emptyMessage`. */
  emptyElementsText?: string
  /** @deprecated No hace nada. Los textos se pasan por prop. */
  messages?: unknown
}

/*
 * `border-collapse: separate` + `border-spacing: 0` en vez de `collapse`: es lo
 * que permite que el `border-radius` del contenedor recorte las celdas. Con
 * `collapse` los bordes de las celdas se fusionan y desbordan las esquinas.
 */
const TABLE_CLASS = cx(
  'w-full border-separate border-spacing-0 bg-surface',
  // Sin líneas verticales: solo reglas horizontales. Las columnas ya quedan
  // separadas por el aire del padding, y la grilla completa agrega ruido que
  // compite con el dato de cada celda.
  '[&_tbody_tr:last-child_td]:border-b-0',
)

/*
 * El scroll horizontal vive en el contenedor y no en la `<table>`: un elemento
 * con `overflow` crea su propio contexto de scroll, así que ahí es donde se
 * recorta el `border-radius` sin que las celdas se le escapen por las esquinas.
 */
const SCROLLER_CLASS =
  'w-full overflow-x-auto rounded-lg border border-line-muted bg-surface shadow-sm'

const EMPTY_DATA: never[] = []
const EMPTY_COLUMNS: never[] = []

interface ResolvedColumnStyle {
  align: ColumnAlign
  verticalAlign: ColumnVerticalAlign
  width?: string
  className?: string
  cellProps: Partial<TableCellProps>
}

/**
 * Lee los estilos de una columna aceptando las dos formas: `meta` (la actual) y
 * los extras sueltos en el nivel superior de la columna (v5).
 *
 * El `meta` de v5 era una FUNCIÓN `(cell) => props`, que choca con el `meta`
 * objeto de TanStack. Se distinguen por `typeof`, así una columna vieja sigue
 * renderizando igual.
 */
const resolveColumnStyle = <TData,>(
  columnDef: ColumnDef<TData, unknown>,
  cell?: Cell<TData, unknown>,
): ResolvedColumnStyle => {
  const legacy = columnDef as TableColumnExtras<TData>
  const rawMeta: unknown = columnDef.meta

  const legacyCellProps =
    typeof rawMeta === 'function'
      ? (rawMeta as (c: Cell<TData, unknown>) => Partial<TableCellProps>)
      : undefined
  const meta = typeof rawMeta === 'object' && rawMeta !== null ? columnDef.meta : undefined

  const cellPropsFn = legacyCellProps ?? meta?.cellProps
  return {
    align: meta?.align ?? legacy.align ?? 'left',
    verticalAlign: meta?.verticalAlign ?? legacy.verticalAlign ?? 'middle',
    width: meta?.width ?? legacy.width,
    className: meta?.className ?? legacy.className,
    cellProps: cellPropsFn && cell ? cellPropsFn(cell) : {},
  }
}

/**
 * Tabla de datos genérica, sobre TanStack Table v8.
 *
 * Renderiza la grilla (encabezados ordenables, celdas alineadas), los estados de
 * carga y vacío, y el paginado. La búsqueda NO es parte de este componente: se
 * compone con `<TableToolbar>`, compartiendo la instancia de `useDataTable`.
 */
export const Table = <TData,>({
  table: tableProp,
  data,
  columns,
  isLoading,
  loading,
  emptyMessage,
  emptyElementsText,
  onRowClick,
  hideHeader = false,
  loadingHeight,
  renderExpandedRowComponent,
  className,
  paginated = false,
  pageSize,
  initialSorting,
  onSortingChange,
  allowRowSelection,
  onRowSelectionChange,
  selectRowProperty,
}: TableProps<TData>) => {
  /*
   * El hook corre siempre — no puede ir dentro de un `if` — pero cuando llega
   * `table` por prop se lo alimenta vacío y sin callbacks, para que no dispare
   * avisos de un estado que el consumidor ya maneja por su cuenta.
   */
  const ownTable = useDataTable<TData>({
    data: tableProp ? EMPTY_DATA : (data ?? EMPTY_DATA),
    columns: tableProp ? EMPTY_COLUMNS : (columns ?? EMPTY_COLUMNS),
    paginated: tableProp ? false : paginated,
    pageSize,
    initialSorting,
    // La forma `data` + `columns` con `onSortingChange` siempre significó orden
    // del lado del servidor; sin ese callback, ordena el cliente.
    manualSorting: !!onSortingChange,
    onSortingChange: tableProp ? undefined : onSortingChange,
    enableRowSelection: allowRowSelection,
    onRowSelectionChange: tableProp ? undefined : onRowSelectionChange,
    rowIdProperty: allowRowSelection ? (selectRowProperty ?? 'id') : selectRowProperty,
    getRowCanExpand: () => !!renderExpandedRowComponent,
  })

  const table = tableProp ?? ownTable

  const showLoader = isLoading ?? loading ?? false
  const emptyText = emptyMessage ?? emptyElementsText ?? 'No hay elementos para mostrar'

  const rows = table.getRowModel().rows
  const headers = table.getFlatHeaders()
  /*
   * `getPageCount()` no alcanza para decidir si hay paginado: sin
   * `getPaginationRowModel` TanStack igual cuenta páginas con su `pageSize` por
   * defecto (10), así que una tabla sin paginar de 11 filas mostraba "Página 1
   * de 2" con todas las filas a la vista. Solo pagina la instancia que lo pidió.
   */
  const isPaginated =
    !!table.options.getPaginationRowModel || !!table.options.manualPagination
  const { ref, height: tbodyHeight } = useTableDimensions(rows)

  const clickable = !!onRowClick
  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, row: Row<TData>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    onRowClick?.(row.original)
  }

  return (
    <div data-testid="table" className={cx('flex w-full flex-col gap-3', className)}>
      <div className={SCROLLER_CLASS}>
        <table className={TABLE_CLASS}>
          {!hideHeader && (
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const style = resolveColumnStyle(header.column.columnDef)
                    const canSort = header.column.getCanSort()
                    const sorted = header.column.getIsSorted()
                    return (
                      <TableCellHeader
                        key={header.id}
                        enableSorting={canSort}
                        align={style.align}
                        sortType={sorted === false ? 'default' : sorted}
                        onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                        width={style.width}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableCellHeader>
                    )
                  })}
                </tr>
              ))}
            </thead>
          )}

          <tbody ref={ref}>
            {showLoader ? (
              <TableLoader height={loadingHeight || tbodyHeight} />
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={headers.length || 1} className="p-4 text-center">
                  <Text size="xs" textAlign="center" color="fade">
                    {emptyText}
                  </Text>
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <Fragment key={row.id}>
                  <tr
                    /*
                     * Una fila clickeable tiene que ser alcanzable por teclado:
                     * un `<tr onClick>` sin `tabIndex` es, para quien no usa
                     * mouse, contenido muerto.
                     *
                     * Lo que NO se hace es ponerle `role="button"`: eso saca a
                     * la fila del modelo de la tabla y sus `<td>` dejan de ser
                     * celdas, así que el lector pierde la relación con los
                     * encabezados — se rompe justo lo que hace navegable una
                     * tabla. Foco + Enter/Espacio alcanza.
                     */
                    tabIndex={clickable ? 0 : undefined}
                    onClick={clickable ? () => onRowClick?.(row.original) : undefined}
                    onKeyDown={clickable ? (e) => handleRowKeyDown(e, row) : undefined}
                    className={cx(
                      'transition-colors duration-[var(--consus-dur-fast)]',
                      'even:bg-surface-sunken hover:bg-neutral-plain-hover',
                      clickable && 'cursor-pointer',
                    )}
                  >
                    {row.getVisibleCells().map((cell) => {
                      const style = resolveColumnStyle(cell.column.columnDef, cell)
                      return (
                        <TableCell
                          key={cell.id}
                          {...style.cellProps}
                          align={style.align}
                          verticalAlign={style.verticalAlign}
                          className={style.className}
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

      {isPaginated && table.getPageCount() > 1 && <TablePagination table={table} />}
    </div>
  )
}

const PageButton = ({
  icon,
  label,
  disabled,
  onClick,
}: {
  icon: typeof faAngleLeft
  label: string
  disabled: boolean
  onClick: () => void
}) => (
  <Button
    variant="outline"
    intent="neutral"
    size="sm"
    iconOnly
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
  >
    <FontAwesomeIcon icon={icon} aria-hidden="true" className="size-3" />
  </Button>
)

/** Controles de paginado. Solo se dibujan si hay más de una página. */
const TablePagination = <TData,>({ table }: { table: ReactTable<TData> }) => {
  const { pageIndex } = table.getState().pagination
  const pageCount = table.getPageCount()

  return (
    <nav
      aria-label="Paginación de la tabla"
      className="flex flex-wrap items-center justify-end gap-2"
    >
      <PageButton
        icon={faAnglesLeft}
        label="Primera página"
        disabled={!table.getCanPreviousPage()}
        onClick={() => table.setPageIndex(0)}
      />
      <PageButton
        icon={faAngleLeft}
        label="Página anterior"
        disabled={!table.getCanPreviousPage()}
        onClick={() => table.previousPage()}
      />
      {/* `aria-live`: sin esto, cambiar de página por teclado no anuncia nada. */}
      <Text size="xs" color="fade" aria-live="polite">
        Página {pageIndex + 1} de {pageCount}
      </Text>
      <PageButton
        icon={faAngleRight}
        label="Página siguiente"
        disabled={!table.getCanNextPage()}
        onClick={() => table.nextPage()}
      />
      <PageButton
        icon={faAnglesRight}
        label="Última página"
        disabled={!table.getCanNextPage()}
        onClick={() => table.setPageIndex(pageCount - 1)}
      />
    </nav>
  )
}
