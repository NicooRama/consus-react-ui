import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from 'react'
import ReactPaginate, { type ReactPaginateProps } from 'react-paginate'
import { cx } from '../../utils/cx'

import { paginationConfig } from './pagination.config'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-pagination-bar-container', className)} {...props} />
  },
)

export interface PaginationBarProps
  extends Omit<
    ReactPaginateProps,
    'pageCount' | 'onPageChange' | 'pageRangeDisplayed' | 'forcePage'
  > {
  pageSize?: number
  pageNumber?: number
  pageCount: number
  hideOnSinglePage?: boolean
  onChange: (selectedItem: { selected: number }) => void
  className?: string
  containerClassName?: string
  subContainerClassName?: string
  'data-testid'?: string
}

export const PaginationBar = forwardRef<HTMLDivElement, PaginationBarProps>(
  function PaginationBar(
    {
      pageSize = 5,
      pageNumber = 0,
      pageCount,
      hideOnSinglePage = true,
      onChange,
      className = 'react-paginate',
      containerClassName = 'pagination',
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      subContainerClassName = 'pages pagination',
      'data-testid': dataTestId,
      ...props
    },
    ref,
  ) {
    if (pageCount < 1 && hideOnSinglePage) {
      return <div ref={ref} />
    }

    return (
      <Container ref={ref} className={className} data-testid={dataTestId}>
        <ReactPaginate
          {...paginationConfig}
          containerClassName={containerClassName}
          previousClassName="previous"
          nextClassName="next"
          forcePage={pageNumber}
          pageCount={pageCount}
          onPageChange={onChange}
          pageRangeDisplayed={pageSize}
          {...props}
        />
      </Container>
    )
  },
)
