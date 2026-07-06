import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

import { mobileMediaQuery } from '../../styles/common'
import { Card } from '../card/Card'
import { Text } from '../text/Text'

const StyledCard = styled(Card)`
  &.select-entity-card {
    display: flex;
    height: 200px;

    ${mobileMediaQuery} {
      height: -moz-available;
      height: -webkit-fill-available;
    }
  }

  .select-description {
    margin: auto;
  }
`

export interface SelectEntityCardProps extends ComponentPropsWithoutRef<'div'> {
  text: string
  className?: string
}

export const SelectEntityCard = forwardRef<HTMLDivElement, SelectEntityCardProps>(
  function SelectEntityCard({ className = '', text, ...props }, ref) {
    return (
      <StyledCard ref={ref} className={`select-entity-card ${className}`} {...props}>
        <Text size="md" className="select-description" color="fade">
          {text}
        </Text>
      </StyledCard>
    )
  },
)
