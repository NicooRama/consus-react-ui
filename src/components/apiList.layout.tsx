import { useEffect, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styled, { css } from 'styled-components'

import { mobileMediaQuery } from '../styles/common'
import type { ConsusRender, Spacing } from '../utils/types'
import { LoaderWrapper } from './loader-wrapper/LoaderWrapper'
import { ListPaginationBar, type ListPaginationBarProps } from './list-pagination-bar/ListPaginationBar'

export const ApiPageContainer = styled.div`
  display: grid;
  grid-auto-flow: row;
  grid-template-columns: 1fr 1fr;
  grid-template-areas: 'list details' 'new new';
  grid-gap: ${({ theme }) => theme.spacing.md}px;

  ${mobileMediaQuery} {
    grid-template-columns: 1fr;
    grid-template-areas: 'list' 'details' 'new';
  }
`

export const entityCardsListStyles = css`
  overflow: auto;
  max-width: 100%;
  grid-area: list;
`

export const entityDetailStyles = css`
  grid-area: details;
  height: fit-content;
`

export const skeletonEntityDetailStyles = css`
  grid-area: details;
`

export const EntityDetails = styled.div`
  ${entityDetailStyles}
`

export const NewLink = styled(Link)`
  text-decoration: none;
  grid-area: new;
  width: fit-content;
`

const ListContainer = styled.div<{ $spacing: Spacing }>`
  ${entityCardsListStyles}

  .content {
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: ${({ theme, $spacing }) => theme.spacing[$spacing]}px;
  }

  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: ${({ theme, $spacing }) => theme.spacing[$spacing]}px;
  }

  .button-wrapper {
    cursor: pointer;
    width: 100%;
    text-align: inherit;
  }
`

// Inlined from @consus/js-utils `normalizeDisplay`.
const normalizeDisplay =
  <T,>(render?: ConsusRender<T>) =>
  (item: T): ReactNode =>
    typeof render === 'function'
      ? render(item)
      : render
        ? (item as Record<string, ReactNode>)[render]
        : (item as unknown as ReactNode)

export interface EntityCardsListProps<T>
  extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  items: T[]
  activeItem?: T
  onClick?: (item: T) => void
  render?: ConsusRender<T>
  emptyMessage?: ReactNode | (() => ReactNode)
  itemSpacing?: Spacing
  paginated?: boolean
  loading?: boolean
  paginationProps?: Partial<ListPaginationBarProps<T>>
}

/**
 * A generic, styled list of entity cards for the "list" grid area of an API page.
 * Iterates `items` of any type `T`; `render` maps an item to its card.
 */
export function EntityCardsList<T>({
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
}: EntityCardsListProps<T>) {
  const pageSize = paginationProps.pageSize ?? 5
  const [renderedItems, setRenderedItems] = useState<T[]>(
    paginated ? items.slice(0, pageSize) : items,
  )
  const [, setPageNumber] = useState(paginationProps.initialPage ?? 0)

  useEffect(() => {
    setRenderedItems(paginated ? items.slice(0, pageSize) : items)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, pageSize, paginated])

  const display = normalizeDisplay(render)

  const renderEmptyMessage = (): ReactNode =>
    typeof emptyMessage === 'function' ? (emptyMessage as () => ReactNode)() : emptyMessage

  const changeItems = (newItems: T[], newPageNumber: number) => {
    setPageNumber(newPageNumber)
    setRenderedItems(newItems)
  }

  return (
    <ListContainer className={className} $spacing={itemSpacing} {...props}>
      <LoaderWrapper loading={loading} center>
        {renderedItems.length > 0 ? (
          <div className="content">
            <ul>
              {renderedItems.map((item, i) => (
                <li key={i} className={activeItem === item ? 'active' : undefined}>
                  {onClick ? (
                    <div role="button" onClick={() => onClick(item)} className="button-wrapper">
                      {display(item)}
                    </div>
                  ) : (
                    display(item)
                  )}
                </li>
              ))}
            </ul>
            {paginated && (
              <ListPaginationBar items={items} onPageChange={changeItems} {...paginationProps} />
            )}
          </div>
        ) : (
          renderEmptyMessage()
        )}
      </LoaderWrapper>
    </ListContainer>
  )
}
