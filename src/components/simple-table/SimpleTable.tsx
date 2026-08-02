import { type ComponentPropsWithoutRef, type ReactElement, forwardRef, type ComponentRef } from 'react'
import { cx } from '../../utils/cx'

import { Text } from '../text/Text'

export const TableContainer = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function TableContainer({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-simple-table-table-container', className)} {...props} />
  },
)

export interface SimpleTableHeader {
  title: string
}

export interface SimpleTableProps extends ComponentPropsWithoutRef<'div'> {
  headers: SimpleTableHeader[]
  children: ReactElement
  className?: string
}

export const SimpleTable = ({ headers, children, className = '', ...props }: SimpleTableProps) => {
  return (
    <TableContainer className={className} {...props}>
      <table>
        <thead>
          {headers.map((header, i) => (
            <th key={i}>
              <Text size="xs" className="th-title">
                {header.title}
              </Text>
            </th>
          ))}
        </thead>
        {children || <tbody></tbody>}
      </table>
    </TableContainer>
  )
}
