import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'
import { faEdit } from '@fortawesome/free-solid-svg-icons'
import { cx } from '../../utils/cx'

import { InteractiveButton } from '../interactive-button/InteractiveButton'
import { InteractiveRemovePopover } from '../interactive-remove-popover/InteractiveRemovePopover'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-interactive-buttons-panel-container', className)} {...props} />
  },
)

/**
 * Clase a aplicar en el elemento PADRE para que el panel aparezca al hacer hover.
 *
 * Era un fragmento `css` de styled-components, que solo servía interpolado
 * dentro de otro bloque styled. Ahora es un nombre de clase: funciona con
 * `className`, con `cx()`, y con cualquier motor de estilos del consumidor.
 *
 * ```tsx
 * <div className={interactiveButtonsPanelParentStyles}>
 *   <InteractiveButtonsPanel … />
 * </div>
 * ```
 */
export const interactiveButtonsPanelParentStyles = 'consus-interactive-buttons-panel-parent'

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
