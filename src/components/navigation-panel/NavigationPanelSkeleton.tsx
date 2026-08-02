import { forwardRef, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../utils/cx'

import { NavigationButtonsContainer } from './NavigationButtonsContainer'
import { SkeletonButton, SkeletonText } from '../skeletons'

const StyledSkeletonText = forwardRef<
  ComponentRef<typeof SkeletonText>,
  ComponentProps<typeof SkeletonText>
>(function StyledSkeletonText({ className = '', ...props }, ref) {
  return <SkeletonText ref={ref} className={cx('consus-navigation-panel-skeleton-styled-skeleton-text', className)} {...props} />
})

const ButtonNextSkeleton = forwardRef<
  ComponentRef<typeof SkeletonButton>,
  ComponentProps<typeof SkeletonButton>
>(function ButtonNextSkeleton({ className = '', ...props }, ref) {
  return <SkeletonButton ref={ref} className={cx('consus-navigation-panel-skeleton-button-next-skeleton', className)} {...props} />
})

export const NavigationPanelSkeleton = () => {
  return (
    <NavigationButtonsContainer>
      <SkeletonButton height="44px" width="84px" />
      <StyledSkeletonText />
      <ButtonNextSkeleton height="44px" width="94px" />
    </NavigationButtonsContainer>
  )
}
