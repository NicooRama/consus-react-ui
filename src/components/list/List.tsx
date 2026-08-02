import {
  isValidElement,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react'

import type { ConsusRender, Spacing } from '../../utils/types'
import { parseMeasure } from '../../styles/css/style.utils'
import { cx } from '../../utils/cx'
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

/**
 * El `<ul>` interno hereda el gap por custom property: `itemSpacing` es un valor
 * de runtime, así que no puede ser una clase estática de Tailwind.
 */
const ListContent = ({ spacing, children }: { spacing: Spacing; children: ReactNode }) => (
  <div
    className="grid grid-cols-1 gap-[var(--list-gap)] [&_ul]:gap-[var(--list-gap)]"
    style={{ ['--list-gap' as string]: parseMeasure(spacing) }}
  >
    {children}
  </div>
)

const CONTAINER_CLASS = cx(
  '[&_ul]:m-0 [&_ul]:grid [&_ul]:list-none [&_ul]:grid-cols-1 [&_ul]:p-0',
  '[&_.button-wrapper]:w-full [&_.button-wrapper]:cursor-pointer [&_.button-wrapper]:text-left',
)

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
    <div className={cx(CONTAINER_CLASS, className)} {...props}>
      <LoaderWrapper loading={loading} center>
        {renderedItems.length > 0 ? (
          <ListContent spacing={itemSpacing}>
            <ul className={itemSpacing}>
              {renderedItems.map((item, i) => (
                <li key={i}>
                  {onClick ? (
                    /*
                     * Era `<div role="button" onClick>`: un div no es enfocable
                     * ni se activa con Enter/Espacio, así que el rol prometía
                     * una interacción que no existía. Un `<button>` real la da.
                     */
                    <button
                      type="button"
                      onClick={() => onClick(item)}
                      aria-current={activeItem === item || undefined}
                      className="button-wrapper"
                    >
                      {renderItem(item)}
                    </button>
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
    </div>
  )
}
