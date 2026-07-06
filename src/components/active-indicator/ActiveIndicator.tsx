import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

export interface ActiveIndicatorProps extends ComponentPropsWithoutRef<'div'> {
  /** Renders the indicator in its active (highlighted) state. */
  active?: boolean
}

const StyledActiveIndicator = styled.div`
  height: auto;
  background-color: transparent;
  width: 4px;
  margin-left: 4px;
  margin-bottom: 4px;
  margin-top: 4px;
  border-radius: 50px;

  &.active {
    background-color: ${({ theme }) => theme.colors.primary.normal};
  }
`

export const ActiveIndicator = forwardRef<HTMLDivElement, ActiveIndicatorProps>(function ActiveIndicator(
  { active = false, className = '', ...props },
  ref,
) {
  return (
    <StyledActiveIndicator
      ref={ref}
      className={`${active ? 'active' : ''} ${className}`.trim()}
      data-testid="active-indicator-test"
      {...props}
    />
  )
})
