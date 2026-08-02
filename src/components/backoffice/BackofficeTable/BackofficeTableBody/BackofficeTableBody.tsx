import { flexRender, type Row } from '@tanstack/react-table'

import { cx } from '../../../../utils/cx'

export interface BackofficeTableBodyProps<TData> {
  rows: Row<TData>[]
  onRowClick?: (values: TData, row: Row<TData>) => void
  'data-testid'?: string
}

export const BackofficeTableBody = <TData,>({
  rows,
  onRowClick,
  ...props
}: BackofficeTableBodyProps<TData>) => {
  const clickable = !!onRowClick

  return (
    <tbody data-testid="backoffice-table-body" {...props}>
      {rows.map((row) => (
        <tr
          key={row.id}
          className={cx(clickable && 'row-clickable cursor-pointer hover:bg-neutral-soft')}
          onClick={() => {
            onRowClick?.(row.original, row)
          }}
        >
          {row.getVisibleCells().map((cell) => (
            <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
          ))}
        </tr>
      ))}
    </tbody>
  )
}
