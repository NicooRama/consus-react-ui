import { faArrowDown, faArrowUp, faSort } from '@fortawesome/free-solid-svg-icons'
import styled from 'styled-components'

import { IconButton, type CustomIconButtonProps } from '../../icon-button/IconButton'

export type SortOrderType = 'default' | 'asc' | 'desc'

export interface SortOrderProps extends CustomIconButtonProps {
  sort?: SortOrderType
}

const StyledIconButton = styled(IconButton)`
  padding: ${({ theme }) => theme.spacing.xxs}px 0;
  width: 30px;
  justify-content: center;
`

export const SortOrder = ({ sort, ...props }: SortOrderProps) => {
  return (
    <StyledIconButton
      icon={sort === 'asc' ? faArrowUp : sort === 'desc' ? faArrowDown : faSort}
      data-testid="sortOrder"
      variant="tertiary"
      {...props}
    />
  )
}
