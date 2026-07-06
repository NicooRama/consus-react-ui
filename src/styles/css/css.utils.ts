import type { ConsusTheme, ThemeColorIndex } from '../theme.interface'
import type { Size, Weight } from '../../utils/types'
import { getIn } from '../../utils/theme.utils'

/** Resolve a colour token or the `"fade"`/`"solid"` typographic aliases. */
export const parseColor = (theme: ConsusTheme, color: ThemeColorIndex | string): string => {
  const path = color === 'fade' || color === 'solid' ? `typographic.${color}` : color
  const resolved = getIn(theme.colors, path)
  return (typeof resolved === 'string' ? resolved : undefined) ?? color
}

/** Resolve a font-size token to a px string, or pass raw values through. */
export const parseFontSize = (theme: ConsusTheme, size: Size | string | number): string => {
  const fontSize = theme.font.size[size as Size]
  return fontSize ? `${fontSize}px` : String(size)
}

/** Resolve a font-weight token to its numeric weight, or pass raw values through. */
export const parseFontWeight = (theme: ConsusTheme, weight: Weight | string | number): string | number => {
  const fontWeight = theme.font.weight[weight as Weight]
  return fontWeight ?? weight
}

/** Build a `grid-template-columns` value from a count or an explicit template. */
export const makeGridLines = (columns: number | string): string => {
  if (!columns) return ''
  if (typeof columns === 'number') return `repeat(${columns}, 1fr)`
  return columns
}
