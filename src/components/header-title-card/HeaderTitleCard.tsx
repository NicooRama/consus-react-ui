import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { faEdit } from '@fortawesome/free-regular-svg-icons'

import { Badge } from '../badge/Badge'
import { Text } from '../text/Text'
import { IconButton } from '../icon-button/IconButton'

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs}px;
  margin-bottom: ${({ theme }) => theme.spacing.xxs}px;

  .active-badge {
    margin-left: auto;
  }
`

const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs}px;
`

// The legacy component used `EditButton`, which is not part of this migration
// pass; it is inlined here as an `IconButton` with the same fixed icon/colour
// and the padding tweaks the legacy `EditButton` applied.
const EditButton = styled(IconButton)`
  &.circle:not(.with-children):not(.mini) {
    padding-left: ${({ theme }) => theme.spacing.sm - 2}px;
    padding-right: ${({ theme }) => theme.spacing.sm - 2}px;
  }

  &.mini {
    padding: ${({ theme }) => `${theme.spacing.xxs}px ${theme.spacing.xxs - 0.75}px`};
  }
`

export interface HeaderTitleCardProps extends ComponentPropsWithoutRef<'div'> {
  text: string
  active: boolean
  showEditButton?: boolean
  showBadge?: boolean
  onEditClick: () => void
}

export const HeaderTitleCard = forwardRef<HTMLDivElement, HeaderTitleCardProps>(
  function HeaderTitleCard(
    { text, active, showEditButton = true, showBadge = true, onEditClick, className = '', ...props },
    ref,
  ) {
    return (
      <Container ref={ref} className={className} {...props}>
        <TitleContainer>
          <Text size="lg" tag="h1" weight="semiBold">
            {text}
          </Text>
          {showEditButton && (
            <EditButton
              icon={faEdit}
              color="warn.normal"
              circle
              mini
              variant="secondary"
              onClick={onEditClick}
            />
          )}
        </TitleContainer>
        {showBadge && (
          <Badge variant={active ? 'success' : 'error'}>{active ? 'ACTIVO' : 'INACTIVO'}</Badge>
        )}
      </Container>
    )
  },
)
