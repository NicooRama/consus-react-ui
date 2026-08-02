import type { CSSProperties } from 'react'
import { flexRender, type HeaderGroup } from '@tanstack/react-table'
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
            <th
              key={header.id}
              scope="col"
              /*
               * `aria-sort` solo se declara en la columna que está ordenando:
               * ponerlo en todas hace que el lector anuncie "sin ordenar" en
               * cada encabezado.
               */
              aria-sort={
                sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined
              }
              className="backoffice-th [&>span+span]:ms-0.5"
              style={{
                width: extras.width ?? 'auto',
                textAlign: (extras.align ?? 'center') as CSSProperties['textAlign'],
              }}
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
            </th>
          )
        })}
      </tr>
    </thead>
  )
}
