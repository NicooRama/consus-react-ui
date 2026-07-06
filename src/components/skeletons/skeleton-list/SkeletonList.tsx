import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { SkeletonPagination } from '../skeleton-pagination/SkeletonPagination'
import { SkeletonCardList } from '../skeleton-card-list/SkeletonCardList'
import { SkeletonInput } from '../skeleton-input/SkeletonInput'

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({ theme }) => theme.spacing.sm}px;
  overflow: auto;
  max-width: 100%;
`

export interface SkeletonListProps extends ComponentPropsWithoutRef<'div'> {
  cardQuantity?: number
  cardWidth: string
  showPagination?: boolean
  showInput?: boolean
}

export const SkeletonList = forwardRef<HTMLDivElement, SkeletonListProps>(
  function SkeletonList(
    { cardQuantity = 8, cardWidth, showPagination = true, showInput = false, ...props },
    ref,
  ) {
    return (
      <Container ref={ref} {...props}>
        {showInput && <SkeletonInput />}
        <SkeletonCardList quantity={cardQuantity} cardHeight={cardWidth} />
        {showPagination && <SkeletonPagination />}
      </Container>
    )
  },
)
