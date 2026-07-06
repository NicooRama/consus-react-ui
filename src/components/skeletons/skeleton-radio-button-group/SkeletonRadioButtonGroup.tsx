import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { mobileMediaQuery } from '../../../styles/common'
import { SkeletonButton } from '../skeleton-button/SkeletonButton'

const Container = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs}px;
  flex-wrap: wrap;

  ${mobileMediaQuery} {
    div {
      width: 100%;
    }
  }
`

export interface SkeletonRadioButtonGroupProps extends ComponentPropsWithoutRef<'div'> {
  buttonWidth?: string
  quantity?: number
}

export const SkeletonRadioButtonGroup = forwardRef<HTMLDivElement, SkeletonRadioButtonGroupProps>(
  function SkeletonRadioButtonGroup({ buttonWidth = '125px', quantity = 5, ...props }, ref) {
    return (
      <Container ref={ref} {...props}>
        {Array.from(Array(quantity).keys()).map((index) => (
          <SkeletonButton width={buttonWidth} key={`button${index}`} />
        ))}
      </Container>
    )
  },
)
