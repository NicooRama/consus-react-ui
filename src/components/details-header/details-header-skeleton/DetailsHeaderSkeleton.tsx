import { type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { ButtonsPanelSkeleton } from '../../buttons-panel/buttons-panel-skeleton/ButtonsPanelSkeleton'
import { Container } from '../detailsHeader.layout'

export interface DetailsHeaderSkeletonProps extends ComponentPropsWithoutRef<'div'> {
  showDetails?: boolean
  showEdit?: boolean
  showRemove?: boolean
  children?: ReactNode
}

export const DetailsHeaderSkeleton = ({
  showDetails = false,
  showEdit = false,
  showRemove = false,
  children,
  ...props
}: DetailsHeaderSkeletonProps) => {
  return (
    <Container {...props}>
      {children}
      <ButtonsPanelSkeleton showDetails={showDetails} showEdit={showEdit} showRemove={showRemove} />
    </Container>
  )
}
