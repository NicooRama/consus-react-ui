import styled from 'styled-components'
import { skeletonBackgroundAnimation } from '../skeleton.animations'
import type { FontSize } from '../../../styles/theme.interface'
import { toDimension } from '../skeleton.utils'

export interface SkeletonTextProps {
  width?: string | number
  size?: FontSize
}

const STYLE_PROPS = new Set(['width', 'size'])

export const SkeletonText = styled.div.withConfig({
  shouldForwardProp: (prop) => !STYLE_PROPS.has(prop),
})<SkeletonTextProps>`
  ${skeletonBackgroundAnimation};
  width: ${({ width = '100%' }) => toDimension(width)};
  height: ${({ theme, size = 'sm' }) => theme.font.size[size] + 3}px;
  border-radius: ${({ theme }) => theme.borderRadius}px;
`
