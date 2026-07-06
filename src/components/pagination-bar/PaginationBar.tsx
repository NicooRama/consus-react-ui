import { forwardRef } from 'react'
import ReactPaginate, { type ReactPaginateProps } from 'react-paginate'
import styled from 'styled-components'

import { paginationConfig } from './pagination.config'

const Container = styled.div`
  .pagination {
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    list-style-type: none;
    gap: ${({ theme }) => theme.spacing.xs}px;
    margin: 0;

    a {
      box-sizing: content-box;
      display: block;
      padding: ${({ theme }) => theme.spacing.xs}px;
      min-width: 18px;
      text-align: center;
      cursor: pointer;
      text-decoration: none;
      color: ${({ theme }) => theme.colors.primary.normal};
      outline: none;
      font-weight: ${({ theme }) => theme.font.weight.semiBold};

      -webkit-touch-callout: none;
      -webkit-user-select: none;
      -khtml-user-select: none;
      -moz-user-select: none;
      -ms-user-select: none;

      &:hover {
        color: ${({ theme }) => theme.colors.primary.darkest};
      }
    }

    li {
      &.active {
        a {
          color: ${({ theme }) => theme.colors.primary.darkest};
          background-color: ${({ theme }) => theme.colors.primary.light};
          border-radius: 50px;
        }
      }

      &:active {
        a {
          color: ${({ theme }) => theme.colors.primary.darkest};
          background-color: ${({ theme }) => theme.colors.primary.normal};
          border-radius: 50px;
        }
      }

      &.selected {
        a {
          color: ${({ theme }) => theme.colors.primary.darkest};
          background-color: ${({ theme }) => theme.colors.primary.light};
          border-radius: 50px;
        }
      }

      &:hover {
        a {
          color: ${({ theme }) => theme.colors.primary.darkest};
          background-color: ${({ theme }) => theme.colors.primary.normal};
          border-radius: 50px;
        }
      }
    }
  }
`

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
