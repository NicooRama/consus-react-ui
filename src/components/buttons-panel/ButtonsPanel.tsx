import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ComponentProps } from 'react'
import { Link } from 'react-router-dom'
import { faEdit, faEye, faTrashAlt } from '@fortawesome/free-regular-svg-icons'
import { cx } from '../../utils/cx'

import { Container } from './ButtonsPanel.layout'
import { IconButton } from '../icon-button/IconButton'
import { ConfirmationPopoverButton } from '../popover/ConfirmationPopoverButton'

const StyledIconButton = forwardRef<
  ComponentRef<typeof IconButton>,
  ComponentProps<typeof IconButton>
>(function StyledIconButton({ className = '', ...props }, ref) {
  return <IconButton ref={ref} className={cx('consus-buttons-panel-styled-icon-button', className)} {...props} />
})

export interface ButtonsPanelProps extends ComponentPropsWithoutRef<'div'> {
  editLink: string
  detailsLink?: string
  confirmationText: string
  onRemoveConfirmation: () => void | Promise<void>
  showDetails?: boolean
  showRemove?: boolean
}

/** A row of details / edit / remove buttons for an entity, backed by router links. */
export const ButtonsPanel = forwardRef<HTMLDivElement, ButtonsPanelProps>(function ButtonsPanel(
  {
    editLink,
    detailsLink,
    confirmationText,
    onRemoveConfirmation,
    showDetails = false,
    showRemove = true,
    className = '',
    ...props
  },
  ref,
) {
  return (
    <Container ref={ref} className={className} {...props}>
      {showDetails && detailsLink && (
        <Link to={detailsLink}>
          <IconButton
            icon={faEye}
            title="Detalle"
            variant="secondary"
            circle
            data-testid="details-button"
          />
        </Link>
      )}
      <Link to={editLink}>
        <StyledIconButton
          icon={faEdit}
          className="edit-button"
          intent="warning"
          circle
          variant="secondary"
          data-testid="edit-button"
        />
      </Link>
      {showRemove && (
        <ConfirmationPopoverButton
          message={confirmationText}
          onAccept={onRemoveConfirmation}
          positions={['bottom', 'left', 'right', 'top']}
        >
          {({ onClick }) => (
            <IconButton
              circle
              intent="danger"
              icon={faTrashAlt}
              onClick={onClick}
              variant="secondary"
              data-testid="delete-button"
            />
          )}
        </ConfirmationPopoverButton>
      )}
    </Container>
  )
})
