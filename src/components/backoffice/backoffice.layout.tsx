import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef } from 'react'
import { cx } from '../../utils/cx'

export const BackofficeFilterPanel = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function BackofficeFilterPanel({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-backoffice-layout-backoffice-filter-panel', className)} {...props} />
  },
)

export const BackofficeContainer = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function BackofficeContainer({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-backoffice-layout-backoffice-container', className)} {...props} />
  },
)

export const BackofficeFooter = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function BackofficeFooter({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-backoffice-layout-backoffice-footer', className)} {...props} />
  },
)
