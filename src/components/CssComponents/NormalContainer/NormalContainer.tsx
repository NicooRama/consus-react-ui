import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import type { CommonStyleProps } from '../../../styles/css/css.interface'
import { layoutParts } from '../../../styles/css/box.classes'
import { mergeDefined, mergeStyles } from '../../../styles/css/style.utils'
import { useIsMobile } from '../../../hooks/useIsMobile'
import { cx } from '../../../utils/cx'

interface StyleProps extends CommonStyleProps {
  width?: string
  center?: boolean
}

export interface NormalContainerProps
  extends StyleProps, Omit<ComponentPropsWithoutRef<'div'>, keyof StyleProps | 'color'> {
  /** Overrides aplicados por debajo de 768px. */
  mobile?: StyleProps
  children?: ReactNode
}

const defaults: StyleProps = {
  width: 'fit-content',
}

export const NormalContainer = forwardRef<HTMLDivElement, NormalContainerProps>(
  function NormalContainer(
    {
      width,
      center,
      padding,
      margin,
      spanGridColumn,
      right,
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
      { width, center, padding, margin, spanGridColumn, right },
      isMobile && mobile,
    )

    const layout = layoutParts(resolved)

    return (
      <div
        ref={ref}
        className={cx(layout.className, className)}
        style={mergeStyles(layout.style, style)}
        {...props}
      >
        {children}
      </div>
    )
  },
)
