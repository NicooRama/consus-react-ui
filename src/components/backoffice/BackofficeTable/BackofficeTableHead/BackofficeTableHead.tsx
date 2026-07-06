import { flexRender, type HeaderGroup } from '@tanstack/react-table'
import styled from 'styled-components'
import { faSortDown, faSortUp } from '@fortawesome/free-solid-svg-icons'

import { Icon } from '../../../icon/Icon'
import { fontAwesomeToIcon } from '../../../icon/icon.utils'

/**
 * Consus-specific extras that can be attached to a tanstack `ColumnDef` to
 * drive backoffice header rendering (alignment / fixed width). All optional.
 */
export interface BackofficeColumnExtras {
  align?: string
  width?: string
}

const sortDownIcon = fontAwesomeToIcon(faSortDown)
const sortUpIcon = fontAwesomeToIcon(faSortUp)

const Th = styled.th<{ $columnAlign?: string; $columnWidth?: string }>`
  span + span {
    margin-left: ${({ theme }) => theme.spacing.xxs}px;
  }

  &.backoffice-th {
    width: ${({ $columnWidth }) => $columnWidth || 'auto'};
    text-align: ${({ $columnAlign }) => $columnAlign || 'center'};
  }
`

export interface BackofficeTableHeadProps<TData> {
  headerGroups: HeaderGroup<TData>[]
  'data-testid'?: string
}

export const BackofficeTableHead = <TData,>({
  headerGroups,
  ...props
}: BackofficeTableHeadProps<TData>) => {
  return (
    <thead data-testid="backoffice-table-head" {...props}>
      <tr>
        {headerGroups[0]?.headers.map((header) => {
          const extras = header.column.columnDef as BackofficeColumnExtras
          const sorted = header.column.getIsSorted()
          return (
            <Th
              className="backoffice-th"
              key={header.id}
              $columnAlign={extras.align}
              $columnWidth={extras.width}
            >
              <span>
                {header.isPlaceholder
                  ? null
                  : flexRender(header.column.columnDef.header, header.getContext())}
              </span>
              <span>
                {sorted === 'desc' ? (
                  <Icon icon={sortDownIcon} width={12} height={12} />
                ) : sorted === 'asc' ? (
                  <Icon icon={sortUpIcon} width={12} height={12} />
                ) : (
                  ''
                )}
              </span>
            </Th>
          )
        })}
      </tr>
    </thead>
  )
}
