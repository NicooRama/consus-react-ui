import { useState, type ReactNode } from 'react'
import type { PopoverPosition } from 'react-tiny-popover'

import { Popover } from './Popover'
import { PlusButton } from '../icon-button/PlusButton'

export interface PlusPopoverButtonFormProps {
  header: string
  /** Render prop for the popover body; receives a `closeModal` callback. */
  children: (args: { closeModal: () => void }) => ReactNode
  positions?: PopoverPosition[]
  initialOpen?: boolean
  /** Called when the plus button is clicked. */
  onClick?: () => void
  onClose: () => void
  className?: string
}

/** A plus button that opens a popover hosting a form. */
export const PlusPopoverButtonForm = ({
  header,
  children,
  initialOpen = false,
  className = '',
  positions = ['top', 'bottom', 'left', 'right'],
  onClose,
  onClick,
}: PlusPopoverButtonFormProps) => {
  const [isOpen, setIsOpen] = useState(initialOpen)

  const closeModal = () => setIsOpen(false)

  const toggle = () => {
    setIsOpen((open) => !open)
    onClick?.()
  }

  return (
    <Popover
      isOpen={isOpen}
      header={header}
      content={children({ closeModal })}
      positions={positions}
      onClose={onClose}
    >
      <div className={className}>
        <PlusButton onClick={toggle} mini circle />
      </div>
    </Popover>
  )
}
