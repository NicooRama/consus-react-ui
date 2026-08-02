import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes } from '@fortawesome/free-solid-svg-icons'

import { ButtonWrapper } from '../button-wrapper/ButtonWrapper'
import { Text } from '../text/Text'
import { cx } from '../../utils/cx'

export interface PopoverHeaderProps extends ComponentPropsWithoutRef<'div'> {
  /** Se llama al hacer click en la × de cerrar. */
  onClose: () => void
  /** Nombre accesible del botón de cerrar. */
  closeLabel?: string
  children?: ReactNode
}

/** Barra de título de un {@link Popover}, con botón de cerrar. */
export const PopoverHeader = forwardRef<HTMLDivElement, PopoverHeaderProps>(
  function PopoverHeader({ children, onClose, closeLabel = 'Cerrar', className = '', ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx(
          'flex items-center gap-1 rounded-t-md border border-b-0 border-line',
          'bg-surface-raised p-2 pb-0',
          className,
        )}
        {...props}
      >
        <Text size="xs" weight="semiBold">
          {children}
        </Text>
        {/* Sin texto visible, la × necesita nombre accesible propio. */}
        <ButtonWrapper onClick={onClose} aria-label={closeLabel} className="ms-auto">
          <FontAwesomeIcon icon={faTimes} aria-hidden="true" />
        </ButtonWrapper>
      </div>
    )
  },
)
