import { forwardRef } from 'react'

import type { Size } from '../../utils/types'
import { Text, type TextProps } from '../text/Text'

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

export interface HeadingProps extends Omit<TextProps, 'tag'> {
  /**
   * El nivel del encabezado en el documento. Es ESTRUCTURA, no tamaño: lo usan
   * el lector de pantalla para armar el índice de la página y el buscador para
   * entender de qué trata.
   */
  level?: HeadingLevel
}

/**
 * El tamaño por defecto de cada nivel.
 *
 * Es solo un default: `size` lo pisa sin tocar el nivel. Esa separación es todo
 * el punto del componente — el caso que aparece en cualquier pantalla es un `h1`
 * que tiene que verse chico porque comparte renglón con la búsqueda, y un `h3`
 * de tarjeta que tiene que verse grande porque es lo único que hay ahí.
 *
 * Sin esta separación, el que diseña elige el `<h*>` por su tamaño y la página
 * termina con un índice que salta de h1 a h4, o con tres h1.
 */
const LEVEL_SIZES: Record<HeadingLevel, Size> = {
  1: 'xlg',
  2: 'lg',
  3: 'md',
  4: 'sm',
  5: 'sm',
  6: 'xs',
}

/**
 * Un encabezado.
 *
 * Se monta sobre `Text`, así que acepta todas sus props: `lines`, `pretty`,
 * `leading`, `intent`.
 *
 *     <Heading level={1} size="lg">Comparador de precios</Heading>
 *     <Heading level={3} size="sm" lines={2}>{product.name}</Heading>
 */
export const Heading = forwardRef<HTMLElement, HeadingProps>(function Heading(
  { level = 2, size, weight = 'semiBold', leading = 'tight', ...props },
  ref,
) {
  return (
    <Text
      ref={ref}
      tag={`h${level}` as TextProps['tag']}
      size={size ?? LEVEL_SIZES[level]}
      weight={weight}
      leading={leading}
      {...props}
    />
  )
})
