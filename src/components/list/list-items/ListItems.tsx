import { type ComponentPropsWithoutRef, type ReactNode } from 'react'

import type { Spacing } from '../../../utils/types'
import { parseMeasure } from '../../../styles/css/style.utils'
import { cx } from '../../../utils/cx'

export interface ListItemsProps extends Omit<ComponentPropsWithoutRef<'ul'>, 'children'> {
  children: ReactNode
  spacing?: Spacing
  tag?: 'ol' | 'ul'
}

/**
 * Lista con separación uniforme entre items.
 *
 * `spacing` acepta cualquier token en runtime, así que el gap va por `style`:
 * Tailwind genera clases escaneando el código como texto, y no puede anticipar
 * un valor que recién existe cuando la app corre.
 */
export function ListItems({
  children,
  tag = 'ul',
  spacing = 'xxs',
  className = '',
  style,
  ...props
}: ListItemsProps) {
  const Component = tag

  return (
    <Component
      className={cx('m-0 flex flex-col p-0 ps-6', className)}
      style={{ gap: parseMeasure(spacing), ...style }}
      {...props}
    >
      {children}
    </Component>
  )
}
