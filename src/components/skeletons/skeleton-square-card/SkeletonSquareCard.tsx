import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { SkeletonSquare } from '../skeleton-square/SkeletonSquare'
import { SkeletonCard } from '../skeleton-card/SkeletonCard'

const StyledSkeletonCard = styled(SkeletonCard)`
  padding: 0;
`

export interface SkeletonSquareCardProps extends ComponentPropsWithoutRef<'div'> {
  height: string
}

export const SkeletonSquareCard = forwardRef<HTMLDivElement, SkeletonSquareCardProps>(
  function SkeletonSquareCard({ height, ...props }, ref) {
    return (
      <StyledSkeletonCard ref={ref} height={height} {...props}>
        <SkeletonSquare />
      </StyledSkeletonCard>
    )
  },
)
