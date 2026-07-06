import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled, { css } from 'styled-components'

import { Text } from '../../text/Text'
import { SortOrder, type SortOrderType } from '../SortOrder/SortOrder'

export type TableCellHeaderAlign = 'left' | 'center' | 'right'

export interface TableCellHeaderProps
  extends Omit<ComponentPropsWithoutRef<'th'>, 'align' | 'width'> {
  enableSorting?: boolean
  focus?: boolean
  children?: ReactNode
  sortType?: SortOrderType
  align?: TableCellHeaderAlign
  width?: string
}

const Th = styled.th<{ $width?: string }>`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  width: ${({ $width }) => $width};
`

const ThContent = styled.div<{ $align: TableCellHeaderAlign }>`
  align-items: center;
  display: flex;
  padding: ${({ theme }) => theme.spacing.sm}px;
  text-align: left;
  gap: ${({ theme }) => theme.spacing.xxs}px;

  ${({ $align }) => {
    if ($align === 'left') {
      return css`
        justify-content: flex-start;
      `
    }
    if ($align === 'center') {
      return css`
        justify-content: center;
      `
    }
    if ($align === 'right') {
      return css`
        justify-content: flex-end;
      `
    }
  }}
`

const SortContainer = styled.span`
  margin-left: ${({ theme }) => theme.spacing.xs}px;
`

export const TableCellHeader = forwardRef<HTMLTableCellElement, TableCellHeaderProps>(
  function TableCellHeader(
    { children, enableSorting, sortType: sort, align = 'left', width, focus, ...props },
    ref,
  ) {
    return (
      <Th ref={ref} data-testid="tableCellHeader" $width={width} {...props}>
        <ThContent $align={align}>
          <Text size="sm" weight="semiBold">
            {children}
          </Text>
          {enableSorting && (
            <SortContainer>
              <SortOrder sort={sort} />
            </SortContainer>
          )}
        </ThContent>
      </Th>
    )
  },
)
