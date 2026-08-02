import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'
import { cx } from '../../utils/cx'

import { Card } from '../card/Card'
import { PlusButton } from '../icon-button/PlusButton'
import { Text } from '../text/Text'

const Content = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Content({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-new-entity-card-content', className)} {...props} />
  },
)

export interface NewEntityCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  description: string
  onClick: () => void
  className?: string
}

export const NewEntityCard = forwardRef<HTMLDivElement, NewEntityCardProps>(function NewEntityCard(
  { description, onClick, className = '', ...props },
  ref,
) {
  return (
    <Card ref={ref} className={className} {...props}>
      <Content>
        <Text size="sm" color="fade"> {description} </Text>
        <PlusButton circle type="button" variant="secondary" onClick={onClick} />
      </Content>
    </Card>
  )
})
