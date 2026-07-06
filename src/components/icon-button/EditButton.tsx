import styled from 'styled-components'
import { faEdit } from '@fortawesome/free-regular-svg-icons'

import { IconButton, type CustomIconButtonProps } from './IconButton'

const StyledIconButton = styled(IconButton)`
  &.circle:not(.with-children):not(.mini) {
    padding-left: ${({ theme }) => theme.spacing.sm - 2}px;
    padding-right: ${({ theme }) => theme.spacing.sm - 2}px;
  }

  &.mini {
    padding: ${({ theme }) => `${theme.spacing.xxs}px ${theme.spacing.xxs - 0.75}px`};
  }
`

/** An `IconButton` with a fixed edit (pencil) icon in the warn colour. */
export const EditButton = ({ children, className = '', ...props }: CustomIconButtonProps) => (
  <StyledIconButton icon={faEdit} color="warn.normal" className={className} {...props}>
    {children}
  </StyledIconButton>
)
