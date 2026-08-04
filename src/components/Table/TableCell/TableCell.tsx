import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../../utils/cx'

export type TableCellAlign = 'left' | 'center' | 'right'
export type TableCellVerticalAlign = 'top' | 'middle' | 'bottom'

export interface TableCellProps extends Omit<ComponentPropsWithoutRef<'td'>, 'align'> {
  children?: ReactNode
  align?: TableCellAlign
  verticalAlign?: TableCellVerticalAlign
  className?: string
}

const ALIGN: Record<TableCellAlign, string> = {
  left: 'text-left',
  center: 'text-center [&_*]:justify-self-center',
  right: 'text-right',
}

const VERTICAL: Record<TableCellVerticalAlign, string> = {
  top: 'align-top',
  middle: 'align-middle',
  bottom: 'align-bottom',
}

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { align = 'left', verticalAlign = 'middle', children, className = '', ...props },
  ref,
) {
  return (
    <td
      ref={ref}
      className={cx(
        'border-b border-line-muted px-4 py-3 text-sm text-fg',
        ALIGN[align],
        VERTICAL[verticalAlign],
        className,
      )}
      {...props}
    >
      {children}
    </td>
  )
})
