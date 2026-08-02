import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import type { CommonStyleProps, ContainerStyleProps } from '../../../styles/css/css.interface'
import { boxStyle, type BoxVars } from '../../../styles/css/box.utils'
import { makeGridLines, parseMeasure } from '../../../styles/css/style.utils'
import { cx } from '../../../utils/cx'

interface StyleProps extends CommonStyleProps, ContainerStyleProps {
  columns?: number | string
  rows?: number | string
  rowGap?: number | string
  columnGap?: number | string
}

export interface GridContainerProps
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
  gap: 'sm',
  columns: 1,
  rows: 'auto',
}

const toVars = (props: StyleProps): BoxVars => ({
  padding: parseMeasure(props.padding),
  margin: parseMeasure(props.margin),
  gap: parseMeasure(props.gap),
  align: props.align,
  justify: props.justify,
  cols: makeGridLines(props.columns),
  rows: makeGridLines(props.rows),
  'row-gap': parseMeasure(props.rowGap),
  'col-gap': parseMeasure(props.columnGap),
})

export const GridContainer = forwardRef<HTMLDivElement, GridContainerProps>(
  function GridContainer(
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
    const desktop: StyleProps = {
      ...desktopDefaults,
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
    }

    return (
      <div
        ref={ref}
        className={cx(
          'consus-box grid',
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
