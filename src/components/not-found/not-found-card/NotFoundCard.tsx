import { forwardRef, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../../utils/cx'

import { Card } from '../../card/Card'
import { NotFound, type NotFoundProps } from '../NotFound'

const StyledCard = forwardRef<
  ComponentRef<typeof Card>,
  ComponentProps<typeof Card>
>(function StyledCard({ className = '', ...props }, ref) {
  return <Card ref={ref} className={cx('consus-not-found-card-styled-card', className)} {...props} />
})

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
