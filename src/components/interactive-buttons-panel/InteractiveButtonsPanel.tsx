import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled, { css } from 'styled-components'
import { faEdit } from '@fortawesome/free-solid-svg-icons'

import { InteractiveButton } from '../interactive-button/InteractiveButton'
import { InteractiveRemovePopover } from '../interactive-remove-popover/InteractiveRemovePopover'

const Container = styled.div`
  opacity: 0;
  position: absolute;
  right: -10px;
  top: -10px;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.xxs}px;
`

/** Styles for the parent element so the panel fades in on hover. */
export const interactiveButtonsPanelParentStyles = css`
  position: relative;

  &:hover {
    .interactive-buttons-panel {
      transition-duration: 0.5s;
      opacity: 1;
    }
  }
`

export interface InteractiveButtonsPanelProps extends ComponentPropsWithoutRef<'div'> {
  showRemove: boolean
  warningMessage: string
  onAcceptRemove: () => void | Promise<void>
  onEditClick: () => void
}

/** Edit / remove actions that fade in over an element on hover (see `interactiveButtonsPanelParentStyles`). */
export const InteractiveButtonsPanel = forwardRef<HTMLDivElement, InteractiveButtonsPanelProps>(
  function InteractiveButtonsPanel(
    { showRemove, warningMessage, onAcceptRemove, onEditClick, className = '', ...props },
    ref,
  ) {
    return (
      <Container ref={ref} className={`interactive-buttons-panel ${className}`.trim()} {...props}>
        <InteractiveButton
          icon={faEdit}
          onClick={onEditClick}
          className="edit-interactive-button"
          onCorner={false}
        />
        {!!showRemove && (
          <InteractiveRemovePopover
            message={warningMessage}
            onAccept={onAcceptRemove}
            className="interactive-remove-popover"
            onCorner={false}
          />
        )}
      </Container>
    )
  },
)
