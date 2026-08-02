import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from 'react'
import { cx } from '../../utils/cx'


export const NavigationButtonsContainer = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function NavigationButtonsContainer({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-navigation-buttons-container-navigation-buttons-container', className)} {...props} />
  },
)
