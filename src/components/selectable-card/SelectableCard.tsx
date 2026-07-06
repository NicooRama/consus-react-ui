import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled, { css } from 'styled-components'

import { Card } from '../card/Card'
import { InteractiveCheckIcon } from './InteractiveCheckIcon/InteractiveCheckIcon'

export interface SelectableCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  active: boolean
  /** Minimum width of the card, in pixels. */
  minWidth?: number
  children?: ReactNode
  'data-testid'?: string
}

const boxShadow = css`
  transition: box-shadow 0.3s ease;
  box-shadow: 0 0 8px 0px ${({ theme }) => theme.colors.boxShadow};
`

const StyledCard = styled(Card)<{ $active: boolean; $minWidth?: number }>`
  min-width: ${({ $minWidth }) => $minWidth || 100}px;
  height: -webkit-fill-available;
  height: fill-available;
  padding: ${({ theme }) => theme.spacing.xs}px;
  box-shadow: none;
  user-select: none;
  cursor: pointer;
  transition-duration: 0.3s;

  ${({ theme, $active }) =>
    $active &&
    css`
      border-color: ${theme.colors.primary.dark};
      ${boxShadow};
    `}

  &:hover {
    ${boxShadow}
  }
`

export const SelectableCard = forwardRef<HTMLDivElement, SelectableCardProps>(function SelectableCard(
  { active, children, minWidth, 'data-testid': dataTestId = 'selectable-card', ...props },
  ref,
) {
  return (
    <StyledCard ref={ref} data-testid={dataTestId} $active={active} $minWidth={minWidth} {...props}>
      <InteractiveCheckIcon active={active} />
      {children}
    </StyledCard>
  )
})
