import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled, { useTheme } from 'styled-components'

import type { ThemeColorIndex } from '../../styles/theme.interface'
import { resolveColor } from '../../utils/theme.utils'
import type { IconInterface } from './icons'

export type { IconInterface } from './icons'

export interface IconProps extends Omit<ComponentPropsWithoutRef<'svg'>, 'color' | 'width' | 'height'> {
  /** The icon definition to render (from `icons` or `fontAwesomeToIcon`). */
  icon: IconInterface
  width?: number
  height?: number
  title?: string
  /** Theme colour token for the icon fill/stroke. */
  color?: ThemeColorIndex
}

const StyledSvg = styled.svg.withConfig({
  shouldForwardProp: (prop) => prop !== '$color',
})<{ $color: ThemeColorIndex; fill?: string }>`
  path {
    fill: ${({ fill, $color, theme }) => fill ?? resolveColor(theme, $color)};
  }
`

export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { icon, className = '', width = 20, height = 20, title, color = 'primary.normal', ...props },
  ref,
) {
  const theme = useTheme()
  return (
    <StyledSvg
      ref={ref}
      className={className}
      width={width}
      height={height}
      viewBox={icon.viewBox}
      stroke={icon.stroke ?? resolveColor(theme, color)}
      strokeWidth={icon.strokeWidth}
      strokeLinecap={icon.strokeLinecap}
      strokeLinejoin={icon.strokeLinejoin}
      fill={icon.fill}
      $color={color}
      {...props}
    >
      <path d={icon.path} />
      {title ? <title>{title}</title> : null}
    </StyledSvg>
  )
})
