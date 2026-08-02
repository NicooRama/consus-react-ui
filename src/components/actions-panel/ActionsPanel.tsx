import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'
import { Link } from 'react-router-dom'
import { faEdit, faEye, faTrashAlt } from '@fortawesome/free-regular-svg-icons'
import { cx } from '../../utils/cx'

import { IconButton } from '../icon-button/IconButton'
import { ConfirmationPopoverButton } from '../popover/ConfirmationPopoverButton'

const Container = forwardRef<ComponentRef<'span'>, ComponentPropsWithoutRef<'span'>>(
  function Container({ className = '', ...props }, ref) {
    return <span ref={ref} className={cx('consus-actions-panel-container', className)} {...props} />
  },
)

export interface ActionsPanelProps extends ComponentPropsWithoutRef<'span'> {
  detailsUrl: string
  editUrl: string
  confirmationMessage: string
  onRemove: () => void | Promise<void>
}

/** A row of details / edit / remove actions for an entity, backed by router links. */
export const ActionsPanel = forwardRef<HTMLSpanElement, ActionsPanelProps>(function ActionsPanel(
  { detailsUrl, editUrl, confirmationMessage, onRemove, ...props },
  ref,
) {
  return (
    <Container ref={ref} {...props}>
      <Link to={detailsUrl}>
        <IconButton title="Ver detalle" intent="neutral" icon={faEye} variant="tertiary" />
      </Link>
      <Link to={editUrl}>
        <IconButton title="Editar" intent="warning" icon={faEdit} variant="tertiary" />
      </Link>
      <ConfirmationPopoverButton message={confirmationMessage} onAccept={onRemove}>
        {({ onClick }) => (
          <IconButton icon={faTrashAlt} onClick={onClick} variant="tertiary" intent="danger" />
        )}
      </ConfirmationPopoverButton>
    </Container>
  )
})
