import {
  isValidElement,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react'
import styled from 'styled-components'

import type { ConsusRender, Spacing } from '../../utils/types'
import { LoaderWrapper } from '../loader-wrapper/LoaderWrapper'
import { ListPaginationBar, type ListPaginationBarProps } from '../list-pagination-bar/ListPaginationBar'

// Inlined from @consus/js-utils `normalizeDisplay`: turns a `ConsusRender` (a key
// or a render function) into a renderer. The renderer also receives whether the
// item is the active one, preserving the legacy `render(item, active)` behaviour.
function normalizeDisplay<T>(render?: ConsusRender<T>): (item: T, active: boolean) => ReactNode {
  if (typeof render === 'function') {
    return (item, active) => (render as (item: T, active?: boolean) => ReactNode)(item, active)
  }
  if (render) {
    return (item) => (item as Record<string, ReactNode>)[render]
  }
  return (item) => item as ReactNode
}

// Inlined from @consus/js-utils `StrUtils.isString`.
const isString = (value: unknown): value is string => typeof value === 'string'

const ListContent = styled.div<{ $spacing: Spacing }>`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({ theme, $spacing }) => theme.spacing[$spacing]}px;

  ul {
    grid-gap: ${({ theme, $spacing }) => theme.spacing[$spacing]}px;
  }
`

const Container = styled.div`
  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
  }

  .button-wrapper {
    cursor: pointer;
    width: 100%;
    text-align: inherit;
  }
`

export interface ListProps<T> extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  items?: T[]
  activeItem?: T
  onClick?: (item: T) => void
  render?: ConsusRender<T>
  emptyMessage?: string | ReactElement | (() => ReactNode)
  className?: string
  itemSpacing?: Spacing
  paginated?: boolean
  loading?: boolean
  paginationProps?: Partial<ListPaginationBarProps<T>>
}

export function List<T>({
  items = [],
  activeItem,
  onClick,
  render,
  itemSpacing = 'sm',
  emptyMessage = 'No hay elementos en la lista',
  loading = false,
  paginated = false,
  className = '',
  paginationProps = {},
  ...props
}: ListProps<T>) {
  const [renderedItems, setRenderedItems] = useState<T[]>(
    paginated ? items.slice(0, paginationProps.pageSize || 5) : items,
  )
  const [pageNumber, setPageNumber] = useState(paginationProps?.initialPage || 0)

  useEffect(() => {
    const pageSize = paginationProps.pageSize || 5
    setRenderedItems(
      paginated ? items.slice(pageNumber * pageSize, pageNumber * pageSize + pageSize) : items,
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, paginationProps.pageSize])

  const renderer = normalizeDisplay(render)
  const emptyMessageRender: () => ReactNode =
    isString(emptyMessage) || isValidElement(emptyMessage)
      ? () => emptyMessage
      : (emptyMessage as () => ReactNode)

  const renderItem = (item: T) => renderer(item, activeItem === item)

  const changeItems = (newItems: T[], newPageNumber: number) => {
    setPageNumber(newPageNumber)
    setRenderedItems(newItems)
  }

  return (
    <Container className={className} {...props}>
      <LoaderWrapper loading={loading} center>
        {renderedItems.length > 0 ? (
          <ListContent $spacing={itemSpacing}>
            <ul className={itemSpacing}>
              {renderedItems.map((item, i) => (
                <li key={i}>
                  {onClick ? (
                    <div role="button" onClick={() => onClick(item)} className="button-wrapper">
                      {renderItem(item)}
                    </div>
                  ) : (
                    renderItem(item)
                  )}
                </li>
              ))}
            </ul>
            {paginated && (
              <ListPaginationBar items={items} onPageChange={changeItems} {...paginationProps} />
            )}
          </ListContent>
        ) : (
          emptyMessageRender()
        )}
      </LoaderWrapper>
    </Container>
  )
}
