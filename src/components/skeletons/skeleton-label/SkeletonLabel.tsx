import styled from 'styled-components'
import { SkeletonText } from '../skeleton-text/SkeletonText'
import { toDimension } from '../skeleton.utils'

export interface SkeletonLabelProps {
  width: string
}

export const SkeletonLabel = styled(SkeletonText)<SkeletonLabelProps>`
  width: ${({ width }) => toDimension(width)};
  margin-bottom: ${({ theme }) => theme.spacing.xxs}px;
`
