import styled, { css } from 'styled-components'

import { ConfirmationPopoverButton } from '../popover/ConfirmationPopoverButton'
import { InteractiveRemoveButton } from '../interactive-remove-button/InteractiveRemoveButton'

export interface InteractiveRemovePopoverProps {
  /** Called when the removal is confirmed. */
  onAccept: () => void | Promise<void>
  /** Confirmation message shown inside the popover. */
  message: string
  /** Absolutely position the trigger in the top-right corner of its container. */
  onCorner?: boolean
  className?: string
  'data-testid'?: string
}

const Container = styled.div<{ $onCorner: boolean }>`
  ${({ $onCorner }) =>
    $onCorner &&
    css`
      position: absolute;
      right: -10px;
      top: -9px;
      opacity: 0;
      z-index: 1;
    `}
`

/** An interactive remove button that confirms removal via a popover. */
export const InteractiveRemovePopover = ({
  onAccept,
  message,
  className = '',
  onCorner = true,
  'data-testid': dataTestId,
}: InteractiveRemovePopoverProps) => {
  return (
    <Container className={className} $onCorner={onCorner}>
      <ConfirmationPopoverButton message={message} onAccept={onAccept} className="interactive-remove-button">
        {({ onClick }) => <InteractiveRemoveButton onClick={onClick} data-testid={dataTestId} />}
      </ConfirmationPopoverButton>
    </Container>
  )
}
