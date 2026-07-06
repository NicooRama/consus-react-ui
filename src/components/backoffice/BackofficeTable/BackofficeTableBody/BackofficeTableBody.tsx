import { flexRender, type Row } from '@tanstack/react-table'
import styled, { css } from 'styled-components'

const Tr = styled.tr<{ $clickable: boolean }>`
  ${({ theme, $clickable }) =>
    $clickable &&
    css`
      &:hover {
        cursor: pointer;
        background-color: ${theme.colors.gray.light};
      }
    `}
`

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
  return (
    <tbody data-testid="backoffice-table-body" {...props}>
      {rows.map((row) => (
        <Tr
          key={row.id}
          className={onRowClick ? 'row-clickable' : ''}
          $clickable={!!onRowClick}
          onClick={() => {
            onRowClick?.(row.original, row)
          }}
        >
          {row.getVisibleCells().map((cell) => (
            <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
          ))}
        </Tr>
      ))}
    </tbody>
  )
}
