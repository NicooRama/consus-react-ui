import { useEffect, useState, type ComponentPropsWithoutRef, type ReactNode, forwardRef, type ComponentRef, type ComponentProps } from 'react'
import { Link } from 'react-router-dom'
import { cx } from '../utils/cx'

import type { ConsusRender, Spacing } from '../utils/types'
import { parseMeasure } from '../styles/css/style.utils'
import { LoaderWrapper } from './loader-wrapper/LoaderWrapper'
import { ListPaginationBar, type ListPaginationBarProps } from './list-pagination-bar/ListPaginationBar'

export const ApiPageContainer = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(
  function ApiPageContainer({ className = '', ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx('consus-api-list-layout-api-page-container', className)}
        {...props}
      />
    )
  },
)

/**
 * Área 'list' de la grilla de una página de API.
 *
 * @deprecated Era un fragmento `css` de styled-components; ahora es un nombre
 * de clase, así que se usa con `className` en vez de interpolarse.
 */
export const entityCardsListStyles = 'consus-entity-cards-list'

/** @deprecated Ahora es un nombre de clase. Ver `entityCardsListStyles`. */
export const entityDetailStyles = 'consus-entity-detail'

/** @deprecated Ahora es un nombre de clase. Ver `entityCardsListStyles`. */
export const skeletonEntityDetailStyles = 'consus-skeleton-entity-detail'

export const EntityDetails = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'>>(
  function EntityDetails({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx(entityDetailStyles, className)} {...props} />
  },
)

export const NewLink = forwardRef<
  ComponentRef<typeof Link>,
  ComponentProps<typeof Link>
>(function NewLink({ className = '', ...props }, ref) {
  return <Link ref={ref} className={cx('consus-api-list-layout-new-link', className)} {...props} />
})

/**
 * Contenedor de la lista. El gap sale de `itemSpacing`, un valor de runtime, así
 * que viaja por custom property y la regla vive en CSS.
 */
const ListContainer = ({
  spacing,
  className = '',
  style,
  ...props
}: ComponentPropsWithoutRef<'div'> & { spacing: Spacing }) => (
  <div
    className={cx(entityCardsListStyles, className)}
    style={{ ['--list-gap']: parseMeasure(spacing), ...style } as React.CSSProperties}
    {...props}
  />
)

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
    <ListContainer className={className} spacing={itemSpacing} {...props}>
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
