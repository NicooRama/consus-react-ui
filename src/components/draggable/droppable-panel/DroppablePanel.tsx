import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type DragEvent,
  type ReactNode,
} from 'react'

export interface DroppablePanelProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onDrop'> {
  onDrop: (event: DragEvent<HTMLDivElement>, id: string) => void
  children: ReactNode
  className?: string
}

const handleDragOver = (event: DragEvent<HTMLDivElement>) => event.preventDefault()

export const DroppablePanel = forwardRef<HTMLDivElement, DroppablePanelProps>(
  function DroppablePanel({ onDrop, children, className = '', ...props }, ref) {
    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
      const id = event.dataTransfer.getData('id')
      onDrop(event, id)
    }

    return (
      <div
        ref={ref}
        className={`droppable-panel ${className}`}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        {...props}
      >
        {children}
      </div>
    )
  },
)
