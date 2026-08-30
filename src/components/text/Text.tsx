import { forwardRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react'

import type { ConsusIntent, Size, Weight } from '../../utils/types'
import type { CommonStyleProps } from '../../styles/css/css.interface'
import { layoutParts } from '../../styles/css/box.classes'
import { mergeStyles } from '../../styles/css/style.utils'
import {
  textParts,
  type TextAlign,
  type TextColorToken,
  type TextLeading,
} from '../../styles/css/text.classes'
import { cx } from '../../utils/cx'

export type TextTag = 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span' | 'label'

/**
 * `fade` y `solid` son los nombres de v4. Desde v5.1 se aceptan además los
 * roles del sistema (`muted`, `subtle`, `inverse`, `on-solid`, `disabled`), que
 * es como se llaman en los tokens y en el resto de los componentes.
 */
export type TextColor = TextColorToken

export interface TextProps
  extends Omit<ComponentPropsWithoutRef<'p'>, 'color'>,
    CommonStyleProps {
  tag?: TextTag
  size?: Size
  weight?: Weight
  /** Alias tipográfico. Sin especificar, hereda del contenedor. */
  color?: TextColor
  /** Intención semántica. Pisa a `color`. */
  intent?: ConsusIntent
  align?: TextAlign
  /** Interlineado. `tight` para títulos, `snug` para texto que envuelve en una tarjeta. */
  leading?: TextLeading
  /**
   * Recorta a N renglones.
   *
   * Reemplaza al `className="line-clamp-2"` escrito a mano, que además de
   * repetirse obliga a acordarse de que `line-clamp` convierte al elemento en un
   * `-webkit-box` —y entonces deja de centrar su propio contenido, que es el bug
   * clásico de los títulos de tarjeta.
   */
  lines?: 1 | 2 | 3 | 4 | 5 | 6
  /** Recorta a un renglón con puntos suspensivos. */
  truncate?: boolean
  uppercase?: boolean
  underline?: boolean
  /** `text-wrap: pretty`: evita dejar una palabra sola en el último renglón. */
  pretty?: boolean
  /** Ancho máximo cómodo de lectura (~65 caracteres). */
  prose?: boolean
  nowrap?: boolean
  children?: ReactNode

  /** @deprecated Usar `align`, que además está tipada. */
  textAlign?: string
}

/**
 * Texto con la escala tipográfica del sistema.
 *
 * Los tamaños salen de `--consus-text-*`, que aplican `clamp()`: el texto escala
 * con el viewport sin media queries y sin romper el zoom del navegador.
 *
 * ─── Qué cambió en v5.1 ──────────────────────────────────────────────────────
 * Las props se resuelven a CLASES y no a un objeto `style`. Un estilo inline le
 * gana en especificidad a cualquier clase, así que antes `className` no podía
 * pisar el tamaño, el color ni la alineación — y hasta el CSS de un contenedor
 * padre quedaba sin efecto sobre el texto de adentro.
 *
 * La regla es la misma que la de los contenedores (ver `box.classes.ts`): token
 * conocido → clase, valor arbitrario → estilo inline. Un `size={13}` sigue
 * funcionando, y sigue siendo inline porque no hay otra forma de expresarlo.
 *
 * ─── Sobre el color ──────────────────────────────────────────────────────────
 * Sin `color` NI `intent` no se emite nada y el texto HEREDA del contenedor.
 * Emitir `fg-default` por defecto rompía cualquier bloque con fondo propio: en
 * claro dejaba texto gris oscuro sobre el azul del sidebar.
 */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  {
    tag = 'p',
    size = 'sm',
    weight = 'regular',
    color,
    intent,
    align,
    leading,
    lines,
    truncate,
    uppercase,
    underline,
    pretty,
    prose,
    nowrap,
    textAlign,
    padding,
    margin,
    right,
    center,
    spanGridColumn,
    className = '',
    style,
    children,
    ...props
  },
  ref,
) {
  const Component = tag as ElementType

  const text = textParts({
    size,
    weight,
    color,
    intent,
    align: align ?? textAlign,
    leading,
    lines,
    truncate,
    uppercase,
    underline,
    pretty,
    prose,
    nowrap,
  })

  const layout = layoutParts({ padding, margin, right, center, spanGridColumn })

  return (
    <Component
      ref={ref}
      /* `m-0` primero: es el reset del margen que traen `<p>` y los `<h*>` del
         preflight. Va antes que `layout.className` para que un `margin` explícito
         le gane. */
      className={cx('m-0', text.className, layout.className, className)}
      style={mergeStyles(text.style, layout.style, style)}
      {...props}
    >
      {children}
    </Component>
  )
})
