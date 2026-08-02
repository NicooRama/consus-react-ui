import { useState, type ComponentPropsWithoutRef, type ReactNode, forwardRef, type ComponentRef } from 'react'
import { Link } from 'react-router-dom'
import { faTrashAlt } from '@fortawesome/free-regular-svg-icons'
import { cx } from '../../utils/cx'

import { Loader } from '../loader/Loader'
import { Button } from '../button/Button'
import { IconButton } from '../icon-button/IconButton'
import { ConfirmationPopoverButton } from '../popover/ConfirmationPopoverButton'
import { EditButton } from '../icon-button/EditButton'

export interface CardFooterProps extends ComponentPropsWithoutRef<'div'> {
  editLink: string
  editTitle: string
  removeTitle: string
  confirmationRemoveMessage: string
  onClickRemove: () => void | Promise<void>
  onActionClick?: () => void | Promise<void>
  actionText?: string
  showRemoveButton?: boolean
  showEditButton?: boolean
  showActionButton?: boolean
  children?: ReactNode
}

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-card-footer-container', className)} {...props} />
  },
)

const ButtonsContainer = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function ButtonsContainer({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-card-footer-buttons-container', className)} {...props} />
  },
)

export const CardFooter = ({
  onActionClick,
  actionText,
  editLink,
  editTitle,
  removeTitle,
  onClickRemove,
  confirmationRemoveMessage,
  showActionButton = false,
  showRemoveButton = true,
  showEditButton = true,
  className = '',
  children,
  ...props
}: CardFooterProps) => {
  const [loading, setLoading] = useState(false)

  const handleActionClick = async () => {
    setLoading(true)
    await onActionClick?.()
    setLoading(false)
  }

  return (
    <Container className={className} {...props}>
      {showActionButton &&
        !!onActionClick &&
        (loading ? <Loader /> : <Button onClick={handleActionClick}>{actionText}</Button>)}
      <ButtonsContainer>
        {children}
        {showEditButton && (
          <Link to={editLink}>
            <EditButton circle title={editTitle} variant="secondary" />
          </Link>
        )}
        {showRemoveButton && (
          <ConfirmationPopoverButton
            message={confirmationRemoveMessage}
            onAccept={() => onClickRemove()}
            className="confirmation-popover"
          >
            {({ onClick }) => (
              <IconButton
                circle
                intent="danger"
                icon={faTrashAlt}
                onClick={onClick}
                variant="secondary"
                title={removeTitle}
                className="remove-button"
              />
            )}
          </ConfirmationPopoverButton>
        )}
      </ButtonsContainer>
    </Container>
  )
}
