import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'
import { faTimes } from '@fortawesome/free-solid-svg-icons'

import { ButtonWrapper } from '../../button-wrapper/ButtonWrapper'
import { fontAwesomeToIcon } from '../../icon/icon.utils'
import { Icon } from '../../icon/Icon'

export interface ModalHeaderProps extends ComponentPropsWithoutRef<'div'> {
  /** Called when the close (×) button is clicked. */
  onClose: () => void
  children?: ReactNode
}

const Container = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  align-items: center;
`

const StyledButtonWrapper = styled(ButtonWrapper)`
  margin-left: auto;
`

/** A modal title row with a close button. */
export const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(function ModalHeader(
  { onClose, children, ...props },
  ref,
) {
  return (
    <Container ref={ref} {...props}>
      {children}
      <StyledButtonWrapper onClick={onClose}>
        <Icon icon={fontAwesomeToIcon(faTimes)} color="gray.darkest" />
      </StyledButtonWrapper>
    </Container>
  )
})
