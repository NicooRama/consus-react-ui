import { getCoreRowModel, useReactTable, type ColumnDef, type Row } from '@tanstack/react-table'
import styled from 'styled-components'

import { TableContainer } from '../../simple-table/SimpleTable'
import { BackofficeTableHead } from './BackofficeTableHead/BackofficeTableHead'
import { BackofficeTableBody } from './BackofficeTableBody/BackofficeTableBody'

const StyledTableContainer = styled(TableContainer)``

const Table = styled.table`
  background-color: white;
`

export interface BackofficeTableProps<TData> {
  data: TData[]
  columns: ColumnDef<TData>[]
  onRowClick?: (values: TData, row: Row<TData>) => void
  className?: string
  'data-testid'?: string
}

export const BackofficeTable = <TData,>({
  data,
  columns,
  onRowClick,
  className,
  ...props
}: BackofficeTableProps<TData>) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <StyledTableContainer data-testid="backoffice-table" className={className} {...props}>
      <Table>
        <BackofficeTableHead headerGroups={table.getHeaderGroups()} />
        <BackofficeTableBody rows={table.getRowModel().rows} onRowClick={onRowClick} />
      </Table>
    </StyledTableContainer>
  )
}
