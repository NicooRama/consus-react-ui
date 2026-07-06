import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { SkeletonButton } from '../skeleton-button/SkeletonButton'

const Container = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs}px;
  flex-wrap: wrap;
`

export interface SkeletonButtonListProps extends ComponentPropsWithoutRef<'div'> {
  quantity: number
  width?: string
  height?: string
}

export const SkeletonButtonList = forwardRef<HTMLDivElement, SkeletonButtonListProps>(
  function SkeletonButtonList(
    { quantity, width = '100%', height = '40px', className = '', ...props },
    ref,
  ) {
    return (
      <Container ref={ref} className={className} {...props}>
        {Array.from(Array(quantity).keys()).map((index) => (
          <SkeletonButton key={`skeletonButtonList-${index}`} width={width} height={height} />
        ))}
      </Container>
    )
  },
)
