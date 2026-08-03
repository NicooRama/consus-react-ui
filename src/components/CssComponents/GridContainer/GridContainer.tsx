import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import type { CommonStyleProps, ContainerStyleProps } from '../../../styles/css/css.interface'
import { layoutParts } from '../../../styles/css/box.classes'
import { mergeDefined, mergeStyles } from '../../../styles/css/style.utils'
import { useIsMobile } from '../../../hooks/useIsMobile'
import { cx } from '../../../utils/cx'

interface StyleProps extends CommonStyleProps, ContainerStyleProps {
  columns?: number | string
  rows?: number | string
  rowGap?: number | string
  columnGap?: number | string
}

export interface GridContainerProps
  extends StyleProps, Omit<ComponentPropsWithoutRef<'div'>, keyof StyleProps | 'color'> {
  /** Overrides aplicados por debajo de 768px. */
  mobile?: StyleProps
  children?: ReactNode
}

const defaults: StyleProps = {
  gap: 'sm',
  columns: 1,
}

export const GridContainer = forwardRef<HTMLDivElement, GridContainerProps>(function GridContainer(
  {
    columns,
    rows,
    rowGap,
    columnGap,
    gap,
    align,
    justify,
    padding,
    margin,
    spanGridColumn,
    right,
    center,
    mobile,
    className = '',
    style,
    children,
    ...props
  },
  ref,
) {
  const isMobile = useIsMobile()

  const resolved = mergeDefined<StyleProps>(
    defaults,
    {
      columns,
      rows,
      rowGap,
      columnGap,
      gap,
      align,
      justify,
      padding,
      margin,
      spanGridColumn,
      right,
      center,
    },
    isMobile && mobile,
  )

  const layout = layoutParts(resolved)

  return (
    <div
      ref={ref}
      className={cx('grid', layout.className, className)}
      style={mergeStyles(layout.style, style)}
      {...props}
    >
      {children}
    </div>
  )
})
