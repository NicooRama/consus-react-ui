import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import type { CommonStyleProps } from '../../../styles/css/css.interface'
import { boxStyle, type BoxVars } from '../../../styles/css/box.utils'
import { parseMeasure } from '../../../styles/css/style.utils'
import { cx } from '../../../utils/cx'

interface StyleProps extends CommonStyleProps {
  width?: string
  center?: boolean
}

export interface NormalContainerProps
  extends StyleProps,
    Omit<ComponentPropsWithoutRef<'div'>, keyof StyleProps | 'color'> {
  /** Overrides aplicados por debajo de 768px. */
  mobile?: StyleProps
  children?: ReactNode
}

/**
 * Los booleanos van como CLASE, no como variable.
 *
 * Meterlos por `--cx-*` obligaba a declarar longhands (`margin-left`,
 * `grid-column`) que, cuando la variable no estaba definida, pisaban al
 * shorthand con su valor inicial.
 */
const flagClasses = (p: { right?: boolean; center?: boolean; spanGridColumn?: boolean }) =>
  cx(p.center && 'mx-auto', p.right && !p.center && 'ms-auto', p.spanGridColumn && 'col-span-full')

/** Los mismos flags, aplicados solo por debajo del breakpoint mobile. */
const flagMobile = (p: { right?: boolean; center?: boolean; spanGridColumn?: boolean }) =>
  cx(
    p.center && 'max-mobile:mx-auto',
    p.right && !p.center && 'max-mobile:ms-auto',
    p.spanGridColumn && 'max-mobile:col-span-full',
  )

const desktopDefaults: StyleProps = {
  center: false,
  width: 'fit-content',
}

const toVars = (props: StyleProps): BoxVars => ({
  width: props.width,
  padding: parseMeasure(props.padding),
  margin: parseMeasure(props.margin),
})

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
    const desktop: StyleProps = {
      ...desktopDefaults,
      width,
      center,
      padding,
      margin,
      spanGridColumn,
      right,
    }

    return (
      <div
        ref={ref}
        className={cx(
          'consus-box',
          flagClasses(desktop),
          mobile && flagMobile({ ...desktop, ...mobile }),
          className,
        )}
        style={{
          ...boxStyle(toVars(desktop), mobile && toVars({ ...desktop, ...mobile })),
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    )
  },
)
