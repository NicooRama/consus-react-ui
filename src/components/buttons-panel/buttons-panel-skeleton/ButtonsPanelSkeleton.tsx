import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { Container } from '../ButtonsPanel.layout'
import { SkeletonCircleImage } from '../../skeletons'

export interface ButtonsPanelSkeletonProps extends ComponentPropsWithoutRef<'div'> {
  showDetails?: boolean
  showEdit?: boolean
  showRemove?: boolean
}

/** Loading placeholder that mirrors the layout of `ButtonsPanel`. */
export const ButtonsPanelSkeleton = forwardRef<HTMLDivElement, ButtonsPanelSkeletonProps>(
  function ButtonsPanelSkeleton(
    { showDetails = false, showEdit = true, showRemove = true, ...props },
    ref,
  ) {
    return (
      <Container ref={ref} {...props}>
        {showDetails && <SkeletonCircleImage size={41} />}
        {showEdit && <SkeletonCircleImage size={41} />}
        {showRemove && <SkeletonCircleImage size={41} />}
      </Container>
    )
  },
)
