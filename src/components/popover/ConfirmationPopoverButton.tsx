import { useState, type MouseEvent, type ReactNode, forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from 'react'
import { faTrashAlt } from '@fortawesome/free-regular-svg-icons'
import type { PopoverPosition } from 'react-tiny-popover'
import { cx } from '../../utils/cx'

import { Popover } from './Popover'
import { Button } from '../button/Button'
import { Text } from '../text/Text'
import { IconButton } from '../icon-button/IconButton'

type ConfirmHandler = (event: MouseEvent<HTMLButtonElement>) => void | Promise<void>

export interface ConfirmationPopoverButtonProps {
  header?: string
  message: string
  onAccept: ConfirmHandler
  onCancel?: ConfirmHandler
  positions?: PopoverPosition[]
  initialIsOpen?: boolean
  /** Render prop for the trigger; receives an `onClick` that toggles the popover. */
  children?: (args: { onClick: () => void }) => ReactNode
  className?: string
}

const PopoverContentContainer = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function PopoverContentContainer({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-confirmation-popover-button-popover-content-container', className)} {...props} />
  },
)

/** A trigger that opens a confirmation popover with cancel/accept actions. */
export const ConfirmationPopoverButton = ({
  header = 'Confirmación',
  message,
  initialIsOpen = false,
  className = '',
  onAccept,
  onCancel = () => {},
  positions = ['top', 'bottom', 'left', 'right'],
  children,
}: ConfirmationPopoverButtonProps) => {
  const [isOpen, setIsOpen] = useState(initialIsOpen)
  const [isAccepting, setIsAccepting] = useState(false)
  const [isCanceling, setIsCanceling] = useState(false)

  const closeModal = () => setIsOpen(false)

  const handleAccept = async (event: MouseEvent<HTMLButtonElement>) => {
    setIsAccepting(true)
    await onAccept(event)
    setIsAccepting(false)
    closeModal()
  }

  const handleCancel = async (event: MouseEvent<HTMLButtonElement>) => {
    setIsCanceling(true)
    await onCancel(event)
    closeModal()
    setIsCanceling(false)
  }

  const popoverContent = (
    <PopoverContentContainer className={className}>
      <Text size="xs">{message}</Text>
      <div className="buttons-panel">
        <Button intent="neutral" variant="tertiary" onClick={handleCancel} disabled={isCanceling}>
          Cancelar
        </Button>
        <Button intent="danger" onClick={handleAccept} disabled={isAccepting}>
          Eliminar
        </Button>
      </div>
    </PopoverContentContainer>
  )

  const onClick = () => setIsOpen(!isOpen)

  return (
    <Popover
      isOpen={isOpen}
      header={header}
      content={popoverContent}
      positions={positions}
      onClose={closeModal}
      contentStyles={{ borderTop: 0 }}
    >
      <span className={className}>
        {children ? (
          children({ onClick })
        ) : (
          <IconButton circle intent="danger" icon={faTrashAlt} onClick={onClick} variant="secondary" />
        )}
      </span>
    </Popover>
  )
}
