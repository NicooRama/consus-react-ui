import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

import type { ThemeColorIndex } from '../../styles/theme.interface'
import { resolveColor } from '../../utils/theme.utils'

export interface ProgressBarProps extends Omit<ComponentPropsWithoutRef<'div'>, 'color'> {
  /** Completion percentage (0–100). Values above 100 are clamped. */
  completed: number
  /** Theme colour token for the filled portion. */
  color: ThemeColorIndex
}

const Container = styled.div`
  height: 8px;
  background-color: ${({ theme }) => theme.colors.gray.lightest};
  border-radius: 16px;
`

const Filler = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$completed' && prop !== '$color',
})<{ $completed: number; $color: ThemeColorIndex }>`
  height: 100%;
  width: ${({ $completed }) => $completed}%;
  background-color: ${({ theme, $color }) => resolveColor(theme, $color)};
  border-radius: inherit;
  text-align: right;
`

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(function ProgressBar(
  { color, completed, ...props },
  ref,
) {
  return (
    <Container ref={ref} {...props}>
      <Filler $completed={completed <= 100 ? completed : 100} $color={color} />
    </Container>
  )
})
