import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'

export interface CardProps extends ComponentPropsWithoutRef<'div'> {
  children?: ReactNode
}

const StyledCard = styled.div`
  box-shadow: 0 0 3px 0 ${({ theme }) => theme.colors.boxShadow};
  position: relative;
  display: inline-block;
  border: ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  padding: ${({ theme }) => theme.spacing.md}px;
  height: fit-content;
  background-color: ${({ theme }) => theme.colors.card.background};
`

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { children, className = '', ...props },
  ref,
) {
  return (
    <StyledCard ref={ref} className={className} data-testid="card" {...props}>
      {children}
    </StyledCard>
  )
})
