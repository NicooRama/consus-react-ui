import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import type { ConsusIntent } from '../../utils/types'
import { INTENT_FG } from '../../styles/intent'
import { cx } from '../../utils/cx'
import type { IconInterface } from './icons'

export type { IconInterface } from './icons'

export interface IconProps
  extends Omit<ComponentPropsWithoutRef<'svg'>, 'color' | 'width' | 'height'> {
  /** Definición del icono (de `icons` o `fontAwesomeToIcon`). */
  icon: IconInterface
  width?: number
  height?: number
  title?: string
  /** Intención semántica. Para un color arbitrario, usar `className`. */
  intent?: ConsusIntent
}

/**
 * Icono SVG.
 *
 * ─── Por qué `currentColor` y `style` ────────────────────────────────────────
 * Desde v5 los colores son `var(--consus-*)`. Un `var()` NO se resuelve dentro
 * de un atributo de presentación de SVG (`fill="var(--x)"` queda literal), pero
 * sí dentro de una propiedad CSS. Por eso el color va en `style.color` y el path
 * lo hereda con `currentColor`.
 *
 * Sin título, el icono es decorativo y se marca `aria-hidden`: un SVG sin nombre
 * accesible que el lector anuncia como "gráfico" es puro ruido.
 */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  {
    icon,
    className = '',
    width = 20,
    height = 20,
    title,
    intent = 'brand',
    fill,
    style,
    ...props
  },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={cx(INTENT_FG[intent], className)}
      width={width}
      height={height}
      viewBox={icon.viewBox}
      stroke={icon.stroke ?? 'currentColor'}
      strokeWidth={icon.strokeWidth}
      strokeLinecap={icon.strokeLinecap}
      strokeLinejoin={icon.strokeLinejoin}
      fill={icon.fill}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      style={style}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d={icon.path} fill={fill ?? 'currentColor'} />
    </svg>
  )
})
