import type { CSSProperties, ReactElement, ReactNode } from 'react'
import {
  ArrowContainer,
  Popover as ReactPopover,
  type PopoverProps as ReactTinyPopoverProps,
  type PopoverState,
} from 'react-tiny-popover'

import { resolveToken } from '../../theming/resolveToken'
import { PopoverHeader } from './PopoverHeader'
import { PopoverContent } from './PopoverContent'

const isString = (value: unknown): value is string => typeof value === 'string'

export interface PopoverProps
  extends Omit<
    ReactTinyPopoverProps,
    'content' | 'children' | 'isOpen' | 'onClickOutside' | 'containerStyle' | 'ref'
  > {
  /** A title string (rendered inside a {@link PopoverHeader}) or a render function receiving `onClose`. */
  header: string | ((args: { onClose: () => void }) => ReactNode)
  /** Whether the popover is currently displayed. */
  isOpen: boolean
  /** The trigger element the popover is anchored to. */
  children: ReactElement
  /** The popover body content. */
  content: ReactNode
  className?: string
  /** Called when the popover requests to close (click outside or header close). */
  onClose: () => void
  /** Inline styles applied to the {@link PopoverContent} wrapper. */
  contentStyles?: CSSProperties
}

/** A themed, arrow-anchored popover built on `react-tiny-popover`. */
export const Popover = ({
  header,
  isOpen,
  children,
  content,
  className = '',
  onClose,
  contentStyles = {},
  ...props
}: PopoverProps) => {
  const renderContent = ({ position, childRect, popoverRect }: PopoverState) => {
    // El color de la flecha lo consume react-tiny-popover como valor JS, no como
    // CSS: hay que resolverlo a un color real, no a un var().
    const color = resolveToken('border-default') || '#dde2ea'
    const arrowStyle: CSSProperties = position === 'bottom' ? { top: '1px' } : {}

    return (
      <ArrowContainer
        position={position}
        childRect={childRect}
        popoverRect={popoverRect}
        arrowStyle={arrowStyle}
        arrowColor={color}
        arrowSize={5}
        className="popover-arrow-container"
        arrowClassName="popover-arrow"
      >
        <div className={className}>
          {isString(header) ? (
            <PopoverHeader onClose={onClose}>{header}</PopoverHeader>
          ) : (
            header({ onClose })
          )}
          <PopoverContent className="popover-content" style={contentStyles}>
            {content}
          </PopoverContent>
        </div>
      </ArrowContainer>
    )
  }

  return (
    <ReactPopover
      content={renderContent}
      isOpen={isOpen}
      reposition={true}
      onClickOutside={onClose}
      containerStyle={{ zIndex: '20' }}
      {...props}
    >
      {children}
    </ReactPopover>
  )
}
