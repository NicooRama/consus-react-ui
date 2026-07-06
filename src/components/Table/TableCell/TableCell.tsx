import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled, { css } from 'styled-components'

export type TableCellAlign = 'left' | 'center' | 'right'
export type TableCellVerticalAlign = 'top' | 'middle' | 'bottom'

export interface TableCellProps extends Omit<ComponentPropsWithoutRef<'td'>, 'align'> {
  children?: ReactNode
  align?: TableCellAlign
  verticalAlign?: TableCellVerticalAlign
  className?: string
}

const Td = styled.td<{ $align: TableCellAlign; $verticalAlign: TableCellVerticalAlign }>`
  padding: ${({ theme }) => theme.spacing.sm}px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  vertical-align: ${({ $verticalAlign }) => $verticalAlign};
  text-align: ${({ $align }) => $align};
  ${({ $align }) =>
    $align === 'center' &&
    css`
      * {
        justify-self: center;
      }
    `}
`

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(function TableCell(
  { align = 'left', verticalAlign = 'middle', children, className = '', ...props },
  ref,
) {
  return (
    <Td ref={ref} $align={align} $verticalAlign={verticalAlign} className={className} {...props}>
      {children}
    </Td>
  )
})
