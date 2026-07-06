import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'

export interface ButtonWrapperProps extends ComponentPropsWithoutRef<'button'> {
  /** Stretch to full width and inherit text alignment from the parent. */
  inherit?: boolean
  children?: ReactNode
}

const StyledButton = styled.button`
  padding: 0;
  border: none;
  background-color: transparent;
  outline: none;
  cursor: pointer;

  &.inherit {
    width: 100%;
    text-align: inherit;
  }
`

/** An unstyled `<button>` — useful when you need button semantics without button chrome. */
export const ButtonWrapper = forwardRef<HTMLButtonElement, ButtonWrapperProps>(
  function ButtonWrapper({ children, className = '', inherit = false, type = 'button', ...props }, ref) {
    return (
      <StyledButton
        ref={ref}
        type={type}
        className={`${className} ${inherit ? 'inherit' : ''}`.trim()}
        {...props}
      >
        {children}
      </StyledButton>
    )
  },
)
