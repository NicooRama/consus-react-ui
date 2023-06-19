import React from 'react'
import { Size, Weight } from '../../utils/types'
import { ThemeColorIndex } from '../../styles/theme.interface'
import { getIn } from '../../utils/utils'
import styled from 'styled-components'

type TextColor = 'fade' | 'solid'

type Tag = 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span'

export interface TextProps {
  tag?: Tag
  size?: Size
  weight?: Weight
  color?: TextColor | ThemeColorIndex
  className?: string
  children: any
  [props: string]: any
}

const Component = styled.div<{ color: TextColor | ThemeColorIndex; size: Size; weight: Weight }>`
  margin: 0;
  font-size: ${({theme, size}) => theme.font.size[size]}px;
  font-weight: ${({theme, weight}) => theme.font.weight[weight]};
  color: ${({theme, color}) => getIn(theme.colors, color === 'fade' || color === 'solid' ? `typographic.${color}` : color)};
`

export const Text: React.FC<TextProps> = ({
  tag = 'p',
  size = 'sm',
  weight = 'regular',
  color = 'solid',
  children,
  className,
  href,
  ...props
}) => {
  return (
    <Component as={tag} weight={weight} color={color} size={size} ref={href} className={className} {...props}>
      {children}
    </Component>
  )
}
