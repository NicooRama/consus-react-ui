import { type ComponentPropsWithoutRef, type MouseEvent, type ReactNode, forwardRef, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../utils/cx'

import { ConfirmationPopoverButton } from '../popover/ConfirmationPopoverButton'
import { TrashButton } from '../icon-button/TrashButton'
import { ListCard } from '../list-card/ListCard'

const Container = forwardRef<
  ComponentRef<typeof ListCard>,
  ComponentProps<typeof ListCard>
>(function Container({ className = '', ...props }, ref) {
  return <ListCard ref={ref} className={cx('consus-entity-list-card-container', className)} {...props} />
})

const Content = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Content({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-entity-list-card-content', className)} {...props} />
  },
)

export interface EntityListCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  children: ReactNode
  confirmationRemoveMessage?: string
  onClickRemove?: (event: MouseEvent<HTMLButtonElement>) => void | Promise<void>
  className?: string
}

export function EntityListCard({
  children,
  confirmationRemoveMessage = '¿Estas seguro que queres eliminar?',
  onClickRemove,
  className = '',
  ...props
}: EntityListCardProps) {
  const handleRemove = async (event: MouseEvent<HTMLButtonElement>) => {
    if (onClickRemove) await onClickRemove(event)
  }

  return (
    <Container className={className} {...props}>
      <Content>
        <div>{children}</div>
        {onClickRemove && (
          <ConfirmationPopoverButton
            message={confirmationRemoveMessage}
            onAccept={handleRemove}
            className="confirmation-popover"
          >
            {({ onClick }) => <TrashButton onClick={onClick} className="entity-delete-button" />}
          </ConfirmationPopoverButton>
        )}
      </Content>
    </Container>
  )
}
