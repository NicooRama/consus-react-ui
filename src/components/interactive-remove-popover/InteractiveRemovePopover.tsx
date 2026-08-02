import { cx } from '../../utils/cx'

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

/** An interactive remove button that confirms removal via a popover. */
export const InteractiveRemovePopover = ({
  onAccept,
  message,
  className = '',
  onCorner = true,
  'data-testid': dataTestId,
}: InteractiveRemovePopoverProps) => {
  return (
    <div className={cx(onCorner && 'absolute -top-2 -right-2.5 z-1 opacity-0', className)}>
      <ConfirmationPopoverButton message={message} onAccept={onAccept} className="interactive-remove-button">
        {({ onClick }) => <InteractiveRemoveButton onClick={onClick} data-testid={dataTestId} />}
      </ConfirmationPopoverButton>
    </div>
  )
}
