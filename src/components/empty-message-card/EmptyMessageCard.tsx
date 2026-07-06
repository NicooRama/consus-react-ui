import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

import { mobileMediaQuery } from '../../styles/common'
import { Card } from '../card/Card'
import { Text } from '../text/Text'

const StyledCard = styled(Card)`
  width: fill-available;
  min-height: 310px;
  display: flex;
  place-items: center;
  place-content: center;

  p {
    text-align: center;
  }

  ${mobileMediaQuery} {
    min-height: initial;
  }
`

export interface EmptyMessageCardProps extends ComponentPropsWithoutRef<'div'> {
  message: string
}

export const EmptyMessageCard = forwardRef<HTMLDivElement, EmptyMessageCardProps>(
  function EmptyMessageCard({ message, ...props }, ref) {
    return (
      <StyledCard ref={ref} {...props}>
        <Text size="md" weight="semiBold" color="fade">
          {message}
        </Text>
      </StyledCard>
    )
  },
)
