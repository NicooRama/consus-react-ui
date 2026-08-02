import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../utils/cx'

import { Card } from '../card/Card'
import { Text } from '../text/Text'

const StyledCard = forwardRef<
  ComponentRef<typeof Card>,
  ComponentProps<typeof Card>
>(function StyledCard({ className = '', ...props }, ref) {
  return <Card ref={ref} className={cx('consus-select-entity-card-styled-card', className)} {...props} />
})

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
