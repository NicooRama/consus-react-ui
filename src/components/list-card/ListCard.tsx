import { forwardRef, type ComponentPropsWithoutRef, type ReactElement } from 'react'
import styled from 'styled-components'

import { ActiveIndicator } from '../active-indicator/ActiveIndicator'
import { Card } from '../card/Card'

const StyledCard = styled(Card)`
  padding: 0;
  display: flex;

  .card-content {
    padding: 24px 24px 22px 16px;
    width: 98%;
  }

  &.clickeable {
    cursor: pointer;
  }
`

export interface ListCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  children: ReactElement | string
  clickeable?: boolean
  onClick?: () => void
  active?: boolean
  className?: string
}

export const ListCard = forwardRef<HTMLDivElement, ListCardProps>(function ListCard(
  { children, onClick, active, className = '', clickeable, ...props },
  ref,
) {
  const handleClick = onClick || (() => {})

  return (
    <StyledCard ref={ref} className={`${className} ${onClick ? 'clickeable' : ''}`} {...props}>
      <ActiveIndicator active={active} />
      <div onClick={handleClick} className="card-content" role="button">
        <div>{children}</div>
      </div>
    </StyledCard>
  )
})
