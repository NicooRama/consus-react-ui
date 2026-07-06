import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { SkeletonPagination } from '../skeleton-pagination/SkeletonPagination'
import { SkeletonCard } from '../skeleton-card/SkeletonCard'

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({ theme }) => theme.spacing.sm}px;
`

export interface SkeletonCardListProps extends ComponentPropsWithoutRef<'div'> {
  quantity?: number
  cardHeight?: string
}

export const SkeletonCardList = forwardRef<HTMLDivElement, SkeletonCardListProps>(
  function SkeletonCardList({ quantity = 7, cardHeight = '100px', ...props }, ref) {
    return (
      <Container ref={ref} {...props}>
        {Array.from(Array(quantity).keys()).map((index) => (
          <SkeletonCard height={cardHeight} key={`card${index}`} />
        ))}
        <SkeletonPagination />
      </Container>
    )
  },
)
