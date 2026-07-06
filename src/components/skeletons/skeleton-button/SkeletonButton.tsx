import styled from 'styled-components'
import { skeletonBackgroundAnimation } from '../skeleton.animations'
import { toDimension } from '../skeleton.utils'

export interface SkeletonButtonProps {
  width?: string | number
  height?: string | number
}

const STYLE_PROPS = new Set(['width', 'height'])

export const SkeletonButton = styled.div.withConfig({
  shouldForwardProp: (prop) => !STYLE_PROPS.has(prop),
})<SkeletonButtonProps>`
  width: ${({ width = '100%' }) => toDimension(width)};
  ${skeletonBackgroundAnimation};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  height: ${({ height = '40px' }) => toDimension(height)};
`
