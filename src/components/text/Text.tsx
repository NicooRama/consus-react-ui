import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react'

import type { ConsusIntent, Size, Weight } from '../../utils/types'
import { INTENT_FG } from '../../styles/intent'
import type { CommonStyleProps } from '../../styles/css/css.interface'
import {
  commonStyle,
  mergeStyles,
  parseFontSize,
  parseFontWeight,
} from '../../styles/css/style.utils'
import { cx } from '../../utils/cx'

export type TextTag = 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'span'
export type TextColor = 'fade' | 'solid'

/**
 * Los dos alias tipográficos, resueltos a sus tokens semánticos.
 *
 * Sin `color` NI `intent` no se emite nada y el texto HEREDA del contenedor.
 * v5 emitía `fg-default` por defecto, y como es un estilo inline le ganaba a
 * cualquier clase: un contenedor con fondo propio (el sidebar, un callout) no
 * podía darle color a su propio texto. En claro eso dejaba texto gris oscuro
 * sobre el azul del sidebar — ilegible; en oscuro pasaba desapercibido porque
 * `fg-default` ya es casi blanco.
 *
 * Heredar da el mismo resultado en el caso normal: `body` ya declara
 * `color: var(--consus-fg-default)`.
 */
const TEXT_COLORS: Record<TextColor, string> = {
  solid: 'var(--consus-fg-default)',
  fade: 'var(--consus-fg-subtle)',
}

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
  textAlign?: string
  uppercase?: boolean
  underline?: boolean
  children?: ReactNode
}

/**
 * Texto con la escala tipográfica del sistema.
 *
 * Los tamaños salen de `--consus-text-*`, que aplican `clamp()`: el texto escala
 * con el viewport sin media queries y sin romper el zoom del navegador.
 *
 * Las props de estilo se resuelven a un objeto `style` en vez de generar clases:
 * `color` y `size` aceptan valores arbitrarios en runtime, que el escaneo
 * estático de Tailwind no puede anticipar.
 */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  {
    tag = 'p',
    size = 'sm',
    weight = 'regular',
    color,
    intent,
    textAlign,
    uppercase,
    underline,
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

  return (
    <Component
      ref={ref}
      className={cx('m-0', intent && INTENT_FG[intent], className)}
      style={mergeStyles(
        {
          fontSize: parseFontSize(size),
          fontWeight: parseFontWeight(weight),
          color: intent || !color ? undefined : TEXT_COLORS[color],
          /*
           * Sin `textAlign` explícito NO se emite nada, para que el texto herede
           * la alineación del contenedor.
           *
           * v4 forzaba `left` siempre. Como es un estilo inline, le ganaba a
           * cualquier clase: un `text-center` en la tarjeta padre no tenía
           * efecto sobre ningún `<Text>` adentro.
           *
           * El cast adapta el `string` de la API pública al union de
           * `CSSProperties`.
           */
          textAlign: textAlign as CSSProperties['textAlign'],
          textTransform: uppercase ? 'uppercase' : undefined,
          textDecoration: underline ? 'underline' : undefined,
        },
        commonStyle({ padding, margin, right, center, spanGridColumn }),
        style,
      )}
      {...props}
    >
      {children}
    </Component>
  )
})
