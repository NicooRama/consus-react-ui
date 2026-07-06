import { forwardRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react'
import styled from 'styled-components'

import type { Size, Weight } from '../../utils/types'
import type { ThemeColorIndex } from '../../styles/theme.interface'
import type { CommonStyleProps } from '../../styles/css/css.interface'
import { parseColor, parseFontSize, parseFontWeight } from '../../styles/css/css.utils'
import { commonCss } from '../../styles/css/common.css'

export type TextTag = 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span'
export type TextColor = 'fade' | 'solid'

export interface TextProps
  extends Omit<ComponentPropsWithoutRef<'p'>, 'color'>,
    CommonStyleProps {
  tag?: TextTag
  size?: Size
  weight?: Weight
  /** `"solid"`/`"fade"` typographic aliases, or any theme colour token. */
  color?: TextColor | ThemeColorIndex
  textAlign?: string
  uppercase?: boolean
  underline?: boolean
  children?: ReactNode
}

/** Props that style the component and must not leak onto the DOM element. */
const STYLE_PROPS = new Set([
  'size',
  'weight',
  'color',
  'textAlign',
  'uppercase',
  'underline',
  'padding',
  'margin',
  'right',
  'center',
  'spanGridColumn',
  'tag',
])

const StyledText = styled('p').withConfig({
  shouldForwardProp: (prop) => !STYLE_PROPS.has(prop),
})<TextProps>`
  margin: 0;
  font-size: ${({ theme, size }) => parseFontSize(theme, size ?? 'sm')};
  text-align: ${({ textAlign }) => textAlign ?? 'left'};
  font-weight: ${({ theme, weight }) => parseFontWeight(theme, weight ?? 'regular')};
  color: ${({ theme, color }) => parseColor(theme, color ?? 'solid')};
  text-transform: ${({ uppercase }) => (uppercase ? 'uppercase' : 'none')};
  text-decoration: ${({ underline }) => (underline ? 'underline' : 'none')};

  ${commonCss()};
`

export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { tag = 'p', size = 'sm', weight = 'regular', color = 'solid', children, ...props },
  ref,
) {
  return (
    <StyledText
      as={tag as ElementType}
      ref={ref}
      size={size}
      weight={weight}
      color={color}
      {...props}
    >
      {children}
    </StyledText>
  )
})
