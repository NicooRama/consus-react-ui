import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'
import { getCoreRowModel, useReactTable, type ColumnDef, type Row } from '@tanstack/react-table'
import { cx } from '../../../utils/cx'

import { TableContainer } from '../../simple-table/SimpleTable'
import { BackofficeTableHead } from './BackofficeTableHead/BackofficeTableHead'
import { BackofficeTableBody } from './BackofficeTableBody/BackofficeTableBody'

const Table = forwardRef<ComponentRef<'table'>, ComponentPropsWithoutRef<'table'>>(
  function Table({ className = '', ...props }, ref) {
    return <table ref={ref} className={cx('consus-backoffice-table-table', className)} {...props} />
  },
)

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
    <TableContainer data-testid="backoffice-table" className={className} {...props}>
      <Table>
        <BackofficeTableHead headerGroups={table.getHeaderGroups()} />
        <BackofficeTableBody rows={table.getRowModel().rows} onRowClick={onRowClick} />
      </Table>
    </TableContainer>
  )
}
