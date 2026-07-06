import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'
import { lighten, darken } from 'polished'

import type { ThemeColorIndex } from '../../styles/theme.interface'
import { resolveColor } from '../../utils/theme.utils'

export interface TagProps extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  /** Theme colour token driving the tag background. */
  color?: ThemeColorIndex
  /** Renders the tag in its active/selected state. */
  active?: boolean
  children?: ReactNode
}

const StyledButton = styled.button.withConfig({
  shouldForwardProp: (prop) => prop !== '$color',
})<{ $color: ThemeColorIndex }>`
  background-color: ${({ theme, $color }) => resolveColor(theme, $color)};
  color: white;
  border-radius: 4px;
  font-size: 14px;
  padding: ${({ theme }) => theme.spacing.xs}px;
  border: 0;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 0.15rem ${({ theme, $color }) => lighten(0.2, resolveColor(theme, $color))};
  }

  &:last-of-type {
    margin-right: 0;
  }

  &.clickeable {
    transition-duration: 0.2s;
    cursor: pointer;

    &:hover {
      background-color: ${({ theme, $color }) => darken(0.1, resolveColor(theme, $color))};
    }
  }

  &.active {
    background-color: ${({ theme, $color }) => darken(0.1, resolveColor(theme, $color))};
  }
`

export const Tag = forwardRef<HTMLButtonElement, TagProps>(function Tag(
  { color = 'tag', children, className = '', active = false, onClick, ...props },
  ref,
) {
  const composedClassName =
    `tag ${className} ${onClick ? 'clickeable' : ' '} ${active ? 'active' : ''}`.trim()
  return (
    <StyledButton
      ref={ref}
      type="button"
      $color={color}
      className={composedClassName}
      onClick={onClick}
      {...props}
    >
      {children}
    </StyledButton>
  )
})
