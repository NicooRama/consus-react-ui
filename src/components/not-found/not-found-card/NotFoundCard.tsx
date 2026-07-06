import styled from 'styled-components'

import { Card } from '../../card/Card'
import { NotFound, type NotFoundProps } from '../NotFound'

const StyledCard = styled(Card)`
  & > div {
    height: calc(400px - ${({ theme }) => theme.spacing.md * 2}px);
  }
`

export interface NotFoundCardProps extends NotFoundProps {
  className?: string
}

export const NotFoundCard = ({ className, message, ...props }: NotFoundCardProps) => {
  return (
    <StyledCard className={className}>
      <NotFound message={message} {...props} />
    </StyledCard>
  )
}
