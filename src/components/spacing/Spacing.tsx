import styled from 'styled-components'
import type { Spacing as SpacingToken } from '../../utils/types'

export interface SpacingProps {
  /** Vertical gap to add below, using a `theme.spacing` token. Defaults to `sm`. */
  spacing?: SpacingToken
}

/** A vertical spacer sized from the theme spacing scale. */
export const Spacing = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== 'spacing',
})<SpacingProps>`
  margin-bottom: ${({ theme, spacing = 'sm' }) => theme.spacing[spacing]}px;
`
