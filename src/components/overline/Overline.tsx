import { forwardRef } from 'react'

import { cx } from '../../utils/cx'
import { Text, type TextProps } from '../text/Text'

export interface OverlineProps extends Omit<TextProps, 'size' | 'weight' | 'uppercase'> {}

/**
 * La etiqueta chica que nombra al control o al dato que tiene al lado.
 *
 * "VISTA", "ORDEN", "ÚLTIMA VEZ", "COMPARAR": no es contenido, es el rótulo de
 * otra cosa. Por eso va en el tamaño más chico de la escala, en versalitas y con
 * el color más apagado — tiene que poder saltearse al leer y estar ahí cuando se
 * la busca.
 *
 * Es un `Text` con el rol fijado, no un componente aparte: acepta `tag`,
 * `intent`, `truncate` y todo lo demás de `Text`.
 *
 * El `tracking-wider` no es decorativo: a este cuerpo, y en mayúsculas, sin
 * separación extra las letras se empastan.
 *
 * Las mayúsculas van por CSS y no en el texto fuente, así el lector de pantalla
 * anuncia "vista" y no "V-I-S-T-A".
 */
export const Overline = forwardRef<HTMLElement, OverlineProps>(function Overline(
  { color = 'subtle', className = '', ...props },
  ref,
) {
  return (
    <Text
      ref={ref}
      size="xxs"
      weight="semiBold"
      uppercase
      color={color}
      className={cx('tracking-wider', className)}
      {...props}
    />
  )
})
