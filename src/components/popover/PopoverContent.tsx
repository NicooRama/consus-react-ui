import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'

export interface PopoverContentProps extends ComponentPropsWithoutRef<'div'> {
  children?: ReactNode
}

const Container = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom-right-radius: ${({ theme }) => theme.borderRadius}px;
  border-bottom-left-radius: ${({ theme }) => theme.borderRadius}px;
  border-top: 0;
  padding: ${({ theme }) => theme.spacing.sm}px;
  font-size: ${({ theme }) => theme.font.size.xxs}px;
  background-color: white;
`

/** The body of a {@link Popover}, rendered below its header. */
export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  function PopoverContent({ children, ...props }, ref) {
    return (
      <Container ref={ref} {...props}>
        {children}
      </Container>
    )
  },
)
