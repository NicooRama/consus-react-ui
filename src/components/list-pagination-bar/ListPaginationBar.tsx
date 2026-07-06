import { useEffect, useState } from 'react'

import { PaginationBar, type PaginationBarProps } from '../pagination-bar/PaginationBar'

// Inlined from @consus/js-utils `PaginationUtils`.
const pageCountOf = (elementsCount: number, pageSize: number): number =>
  Math.ceil(elementsCount / pageSize)

/**
 * Given a change in the number of elements, returns the correct page for the
 * currently selected page (if the selected page no longer exists, falls back to 0).
 */
const normalizePageSelected = (
  elementsCount: number,
  pageSize: number,
  pageNumber: number,
): number => (pageCountOf(elementsCount, pageSize) >= pageNumber + 1 ? pageNumber : 0)

/** Whether the "previous"/"next" navigation buttons should be hidden. */
const areNavigationNecesary = (pageCount: number): boolean => pageCount <= 1

/** Slices the given elements down to the ones displayed on the selected page. */
const pageState = <T,>(
  pageNumber: number,
  pageSize: number,
  elements: T[],
): [T[], number] => {
  const normalizedPage = normalizePageSelected(elements.length, pageSize, pageNumber)
  const initOfPage = normalizedPage * pageSize
  return [elements.slice(initOfPage, initOfPage + pageSize), normalizedPage]
}

export interface ListPaginationBarProps<T>
  extends Omit<PaginationBarProps, 'pageCount' | 'onChange' | 'pageNumber'> {
  items: T[]
  onPageChange: (items: T[], pageNumber: number) => void
  initialPage?: number
  pageSize?: number
  className?: string
  hideNavigators?: boolean
}

export function ListPaginationBar<T>({
  items,
  pageSize = 5,
  initialPage = 0,
  onPageChange,
  className = '',
  hideNavigators = false,
  ...props
}: ListPaginationBarProps<T>) {
  const [actualPageNumber, setActualPageNumber] = useState(initialPage)

  const pageCount = pageCountOf(items.length, pageSize)

  const changePage = (pageNumber: number) => {
    const [itemsOfPage, pageSelected] = pageState(pageNumber, pageSize, items)
    setActualPageNumber(pageSelected)
    onPageChange(itemsOfPage, pageNumber)
  }

  useEffect(() => {
    changePage(actualPageNumber)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, pageSize])

  const navigationClass = (navClass: string) =>
    areNavigationNecesary(pageCount) || hideNavigators ? 'd-none' : navClass

  const changePageNormalized = (selectedPageNumber: { selected: number }) =>
    changePage(selectedPageNumber.selected)

  return (
    <PaginationBar
      className={className}
      previousClassName={navigationClass('previous')}
      nextClassName={navigationClass('next')}
      pageNumber={actualPageNumber}
      pageCount={pageCount}
      pageSize={pageSize}
      onChange={changePageNormalized}
      {...props}
    />
  )
}
