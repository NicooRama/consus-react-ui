import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes } from '@fortawesome/free-solid-svg-icons'

import { ButtonWrapper } from '../button-wrapper/ButtonWrapper'
import { Text } from '../text/Text'

export interface PopoverHeaderProps extends ComponentPropsWithoutRef<'div'> {
  /** Called when the close (×) button is clicked. */
  onClose: () => void
  children?: ReactNode
}

const Container = styled.div`
  background-color: white;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs}px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  padding: ${({ theme }) => theme.spacing.sm}px;
  padding-bottom: 0;
  border-bottom: 0;
`

const StyledButtonWrapper = styled(ButtonWrapper)`
  margin-left: auto;
`

/** The title bar of a {@link Popover}, with a close button. */
export const PopoverHeader = forwardRef<HTMLDivElement, PopoverHeaderProps>(
  function PopoverHeader({ children, onClose, ...props }, ref) {
    return (
      <Container ref={ref} {...props}>
        <Text size="xs" weight="semiBold">
          {children}
        </Text>
        <StyledButtonWrapper onClick={onClose}>
          <FontAwesomeIcon icon={faTimes} />
        </StyledButtonWrapper>
      </Container>
    )
  },
)
