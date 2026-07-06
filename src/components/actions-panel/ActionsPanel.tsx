import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { faEdit, faEye, faTrashAlt } from '@fortawesome/free-regular-svg-icons'

import { IconButton } from '../icon-button/IconButton'
import { ConfirmationPopoverButton } from '../popover/ConfirmationPopoverButton'

const Container = styled.span`
  display: flex;
  place-content: center;
  gap: ${({ theme }) => theme.spacing.xs}px;

  * {
    padding: 0 !important;
  }
`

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
        <IconButton title="Ver detalle" color="gray.black" icon={faEye} variant="tertiary" />
      </Link>
      <Link to={editUrl}>
        <IconButton title="Editar" color="warn.dark" icon={faEdit} variant="tertiary" />
      </Link>
      <ConfirmationPopoverButton message={confirmationMessage} onAccept={onRemove}>
        {({ onClick }) => (
          <IconButton icon={faTrashAlt} onClick={onClick} variant="tertiary" color="error.normal" />
        )}
      </ConfirmationPopoverButton>
    </Container>
  )
})
