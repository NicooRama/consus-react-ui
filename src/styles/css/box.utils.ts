import type { CSSProperties } from 'react'

/**
 * Traduce un mapa de propiedades de layout a las custom properties `--cx-*-d` /
 * `--cx-*-m` que consume `box.css`.
 *
 * El componente nunca escribe `--cx-gap` directo: un estilo inline le gana en
 * especificidad a cualquier regla de clase, así que la media query no podría
 * pisarlo. Escribe el par y la hoja calcula cuál aplica.
 */
export type BoxVars = Partial<
  Record<
    | 'padding'
    | 'margin'
    | 'gap'
    | 'align'
    | 'justify'
    | 'direction'
    | 'wrap'
    | 'grow'
    | 'shrink'
    | 'cols'
    | 'rows'
    | 'row-gap'
    | 'col-gap'
    | 'width',
    string | number | undefined
  >
>

export const boxStyle = (desktop: BoxVars, mobile?: BoxVars): CSSProperties => {
  const style: Record<string, string | number> = {}

  for (const [key, value] of Object.entries(desktop)) {
    if (value !== undefined && value !== '') style[`--cx-${key}-d`] = value
  }
  for (const [key, value] of Object.entries(mobile ?? {})) {
    if (value !== undefined && value !== '') style[`--cx-${key}-m`] = value
  }

  return style as CSSProperties
}
