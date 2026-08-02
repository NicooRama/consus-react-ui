import { forwardRef, type ComponentPropsWithoutRef, type ReactNode, type ComponentRef } from 'react'
import { faTimes } from '@fortawesome/free-solid-svg-icons'
import { cx } from '../../../utils/cx'

import { ButtonWrapper } from '../../button-wrapper/ButtonWrapper'
import { fontAwesomeToIcon } from '../../icon/icon.utils'
import { Icon } from '../../icon/Icon'

export interface ModalHeaderProps extends ComponentPropsWithoutRef<'div'> {
  /** Called when the close (×) button is clicked. */
  onClose: () => void
  children?: ReactNode
}

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-modal-header-container', className)} {...props} />
  },
)

/** A modal title row with a close button. */
export const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(function ModalHeader(
  { onClose, children, ...props },
  ref,
) {
  return (
    <Container ref={ref} {...props}>
      {children}
      <ButtonWrapper onClick={onClose} aria-label="Cerrar" className="ms-auto">
        <Icon icon={fontAwesomeToIcon(faTimes)} intent="neutral" aria-hidden="true" />
      </ButtonWrapper>
    </Container>
  )
})
