import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from 'react'

import type { CommonStyleProps, ContainerStyleProps } from '../../../styles/css/css.interface'
import { layoutParts } from '../../../styles/css/box.classes'
import { mergeDefined, mergeStyles } from '../../../styles/css/style.utils'
import { useIsMobile } from '../../../hooks/useIsMobile'
import { cx } from '../../../utils/cx'

interface StyleProps extends CommonStyleProps, ContainerStyleProps {
  direction?: CSSProperties['flexDirection']
  wrap?: CSSProperties['flexWrap']
  grow?: number
  shrink?: number
}

export interface FlexContainerProps
  extends StyleProps, Omit<ComponentPropsWithoutRef<'div'>, keyof StyleProps | 'color'> {
  /** Overrides aplicados por debajo de 768px. */
  mobile?: StyleProps
  children?: ReactNode
}

const defaults: StyleProps = {
  direction: 'row',
  gap: 'sm',
  wrap: 'nowrap',
}

export const FlexContainer = forwardRef<HTMLDivElement, FlexContainerProps>(function FlexContainer(
  {
    direction,
    wrap,
    grow,
    shrink,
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
      direction,
      wrap,
      grow,
      shrink,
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
      className={cx('flex', layout.className, className)}
      style={mergeStyles(layout.style, style)}
      {...props}
    >
      {children}
    </div>
  )
})
