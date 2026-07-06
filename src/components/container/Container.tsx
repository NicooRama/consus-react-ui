import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'

export interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
  children?: ReactNode
}

const StyledContainer = styled.div`
  max-width: 1128px;
  padding-left: ${({ theme }) => theme.spacing.md}px;
  padding-right: ${({ theme }) => theme.spacing.md}px;
  margin: ${({ theme }) => theme.spacing.md}px auto;
`

export const Container = forwardRef<HTMLDivElement, ContainerProps>(function Container(
  { children, className = '', ...props },
  ref,
) {
  return (
    <StyledContainer ref={ref} className={className} {...props}>
      {children}
    </StyledContainer>
  )
})
