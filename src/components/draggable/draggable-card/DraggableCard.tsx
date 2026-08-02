import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type DragEvent,
  type MouseEvent,
  type ReactElement,
} from 'react'

import { Card } from '../../card/Card'

export interface DraggableCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  children: ReactElement | string
  onClick?: () => void
  onWheelClick?: () => void
  dragId: string
  className?: string
}

export const DraggableCard = forwardRef<HTMLDivElement, DraggableCardProps>(
  function DraggableCard(
    { onClick = () => {}, onWheelClick = () => {}, children, dragId, className = '', ...props },
    ref,
  ) {
    const handleDragStart = (event: DragEvent<HTMLDivElement>) => {
      event.dataTransfer.setData('id', dragId)
    }

    const handleMouseDown = (event: MouseEvent<HTMLDivElement>) => {
      if (event.nativeEvent.button === 1) {
        onWheelClick()
      }
    }

    return (
      <Card
        ref={ref}
        className={`draggable-card cursor-grab ${className}`.trim()}
        id={dragId}
        onDragStart={handleDragStart}
        onClick={onClick}
        onMouseDown={handleMouseDown}
        draggable
        {...props}
      >
        {children}
      </Card>
    )
  },
)
