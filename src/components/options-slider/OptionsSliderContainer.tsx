import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from 'react'

import type { CommonStyleProps, ContainerStyleProps } from '../../styles/css/css.interface'
import { commonStyle, containerStyle, mergeStyles } from '../../styles/css/style.utils'
import { swiperScrollBar } from '../../styles/css.utils'
import { cx } from '../../utils/cx'

export interface OptionsSliderContainerProps
  extends Omit<ComponentPropsWithoutRef<'div'>, 'color'>,
    CommonStyleProps,
    ContainerStyleProps {
  /** Dirección del flex. Default `row`. */
  direction?: string
  /** Wrap del flex. Default `nowrap`. */
  wrap?: string
  /** Valor de `flex-grow`. */
  grow?: number
  /** Aplica el tratamiento de carrusel horizontal con barra discreta. */
  withScroll?: boolean
}

/**
 * Contenedor de un carrusel de opciones.
 *
 * Las props de layout se resuelven a un objeto `style`: aceptan valores
 * arbitrarios en runtime (`gap={12}`, `direction="column-reverse"`), que el
 * escaneo estático de Tailwind no puede anticipar.
 */
export const OptionsSliderContainer = forwardRef<HTMLDivElement, OptionsSliderContainerProps>(
  function OptionsSliderContainer(
    {
      withScroll,
      direction = 'row',
      wrap = 'nowrap',
      grow,
      gap,
      align,
      justify,
      padding,
      margin,
      spanGridColumn,
      right,
      center,
      className = '',
      style,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={cx('flex', withScroll && swiperScrollBar(), className)}
        style={mergeStyles(
          {
            flexDirection: direction as CSSProperties['flexDirection'],
            flexWrap: wrap as CSSProperties['flexWrap'],
            flexGrow: grow,
          },
          commonStyle({ padding, margin, right, center, spanGridColumn }),
          containerStyle({ gap, align, justify }, { gap: 'sm' }),
          style,
        )}
        {...props}
      >
        {children}
      </div>
    )
  },
)
