import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import type { Size } from '../../../utils/types'
import { cx } from '../../../utils/cx'
import { toDimension } from '../skeleton.utils'

export interface SkeletonTextProps extends Omit<ComponentPropsWithoutRef<'div'>, 'width'> {
  width?: string | number
  size?: Size
}

/**
 * La altura sigue la escala fluida: `calc(var(--consus-text-*) + 3px)` reproduce
 * el `theme.font.size[size] + 3` de v4, pero escalando con el viewport igual que
 * el texto que está simulando.
 */
export const SkeletonText = forwardRef<HTMLDivElement, SkeletonTextProps>(function SkeletonText(
  { width = '100%', size = 'sm', className = '', style, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cx('consus-skeleton rounded-md', className)}
      style={{
        width: toDimension(width),
        height: `calc(var(--consus-text-${size}) + 3px)`,
        ...style,
      }}
      {...props}
    />
  )
})
