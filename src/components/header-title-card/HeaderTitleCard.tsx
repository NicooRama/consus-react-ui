import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ComponentProps } from 'react'
import { faEdit } from '@fortawesome/free-regular-svg-icons'
import { cx } from '../../utils/cx'

import { Badge } from '../badge/Badge'
import { Text } from '../text/Text'
import { IconButton } from '../icon-button/IconButton'

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-header-title-card-container', className)} {...props} />
  },
)

const TitleContainer = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function TitleContainer({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-header-title-card-title-container', className)} {...props} />
  },
)

// The legacy component used `EditButton`, which is not part of this migration
// pass; it is inlined here as an `IconButton` with the same fixed icon/colour
// and the padding tweaks the legacy `EditButton` applied.
const EditButton = forwardRef<
  ComponentRef<typeof IconButton>,
  ComponentProps<typeof IconButton>
>(function EditButton({ className = '', ...props }, ref) {
  return <IconButton ref={ref} className={cx('consus-header-title-card-edit-button', className)} {...props} />
})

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
              intent="warning"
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
