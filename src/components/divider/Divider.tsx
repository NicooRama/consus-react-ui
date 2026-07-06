import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled, { css } from 'styled-components'

import type { ThemeColorIndex } from '../../styles/theme.interface'
import { resolveColor } from '../../utils/theme.utils'

export type DividerOrientation = 'horizontal' | 'vertical'

export interface DividerProps extends ComponentPropsWithoutRef<'div'> {
  /** Theme colour token for the divider line. Defaults to `"border"`. */
  color?: ThemeColorIndex
  /** Line orientation. Defaults to `"horizontal"`. */
  orientation?: DividerOrientation
}

const StyledDivider = styled.div<{
  $color: ThemeColorIndex
  $orientation: DividerOrientation
}>`
  ${({ theme, $orientation, $color }) =>
    $orientation === 'horizontal'
      ? css`
          border-bottom: 1px solid ${resolveColor(theme, $color)};
          width: 100%;
        `
      : css`
          border-left: 1px solid ${resolveColor(theme, $color)};
          height: auto;
        `}
`

export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(
  { className = '', color = 'border', orientation = 'horizontal', ...props },
  ref,
) {
  return (
    <StyledDivider
      ref={ref}
      className={className}
      $color={color}
      $orientation={orientation}
      {...props}
    />
  )
})

export const VerticalDivider = forwardRef<HTMLDivElement, DividerProps>(function VerticalDivider(
  props,
  ref,
) {
  return <Divider ref={ref} orientation="vertical" {...props} />
})

export const HorizontalDivider = forwardRef<HTMLDivElement, DividerProps>(function HorizontalDivider(
  props,
  ref,
) {
  return <Divider ref={ref} orientation="horizontal" {...props} />
})
