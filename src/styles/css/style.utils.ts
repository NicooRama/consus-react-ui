import type { CSSProperties } from 'react'

import type { Size, Spacing, Weight } from '../../utils/types'
import type { CommonStyleProps, ContainerStyleProps } from './css.interface'

/**
 * Sistema de estilos dinámicos, sin CSS-in-JS.
 *
 * ─── Por qué objetos de estilo y no clases de Tailwind ───────────────────────
 * Estos componentes aceptan valores ARBITRARIOS en runtime: `padding="sm md"`,
 * `gap={12}`, `align="space-evenly"`, `columns="200px 1fr auto"`. Tailwind
 * genera clases escaneando el código como texto plano, así que no puede producir
 * una clase para un valor que recién existe cuando la app corre.
 *
 * Un objeto `style` sí: es dinámico por naturaleza, no genera CSS en runtime
 * (no hay serialización ni inyección de `<style>`, que era el costo real de
 * styled-components) y las referencias siguen siendo tokens `var(--consus-*)`,
 * así que heredan el cambio de modo igual que todo lo demás.
 */

const SPACING_STEP: Record<Spacing, number> = {
  xxs: 1, xs: 2, sm: 3, md: 4, lg: 5, xlg: 6, x1: 7, x2: 8, x3: 9, x4: 10,
}

const isSpacingToken = (value: string): value is Spacing => value in SPACING_STEP

/**
 * Convierte un token de spacing / número / longitud CSS en una medida concreta.
 * - `"sm"`     → `var(--consus-space-3)`
 * - `"sm md"`  → `var(--consus-space-3) var(--consus-space-4)`
 * - `16`       → `16px`
 * - `"50%"`    → tal cual
 */
export function parseMeasure(measure: Spacing | string | number | undefined): string | undefined {
  if (measure === undefined || measure === null || measure === '') return undefined
  if (measure === 0) return '0'
  if (!isNaN(Number(measure))) return `${measure}px`

  const value = String(measure)
  if (value.includes('%')) return value

  return value
    .split(' ')
    .map((part) => (isSpacingToken(part) ? `var(--consus-space-${SPACING_STEP[part]})` : part))
    .join(' ')
}

/** Resuelve un token de tamaño a la escala fluida, o deja pasar valores crudos. */
export const parseFontSize = (size: Size | string | number): string => {
  const tokens: readonly string[] = ['xxs', 'xs', 'sm', 'md', 'lg', 'xlg', 'xxlg', 'xxxlg']
  if (typeof size === 'string' && tokens.includes(size)) return `var(--consus-text-${size})`
  return typeof size === 'number' ? `${size}px` : String(size)
}

const WEIGHTS: Record<Weight, number> = { bold: 700, semiBold: 600, regular: 400, light: 300 }

/** Resuelve un token de peso a su número, o deja pasar valores crudos. */
export const parseFontWeight = (weight: Weight | string | number): string | number =>
  (typeof weight === 'string' && WEIGHTS[weight as Weight]) || weight

/** Arma un `grid-template-*` desde un número de tracks o una plantilla explícita. */
export const makeGridLines = (columns: number | string | undefined): string | undefined => {
  if (!columns) return undefined
  if (typeof columns === 'number') return `repeat(${columns}, 1fr)`
  return columns
}

/** Spacing + alineación compartidos por contenedores y tipografía. */
export const commonStyle = (
  props: CommonStyleProps,
  defaults: Partial<CommonStyleProps> = {},
): CSSProperties => {
  const { padding, margin, right, center, spanGridColumn } = mergeDefined(defaults, props)

  return {
    padding: parseMeasure(padding),
    // `center` gana sobre `margin` porque es más específico; `right` solo empuja
    // por la izquierda, así que puede convivir con un margin propio.
    margin: center ? '0 auto' : parseMeasure(margin),
    marginLeft: right && !center ? 'auto' : undefined,
    gridColumn: spanGridColumn ? '1 / -1' : undefined,
  }
}

/** Gap + alineación de un contenedor flex/grid. */
export const containerStyle = (
  props: ContainerStyleProps,
  defaults: Partial<ContainerStyleProps> = {},
): CSSProperties => {
  const { gap, align, justify } = mergeDefined(defaults, props)

  return {
    gap: parseMeasure(gap),
    alignItems: align,
    justifyContent: justify,
  }
}

/**
 * Spread que ignora las claves `undefined`.
 *
 * Un spread normal sí las copia, y eso pisa lo que venía antes: con
 * `{ ...defaults, columns }` y `columns === undefined`, el default se pierde.
 * Ese bug hacía que el `columns: 1` por defecto de `GridContainer` no llegara
 * nunca al DOM.
 */
export const mergeDefined = <T extends object>(...sources: Array<T | undefined | false>): T => {
  const out: Record<string, unknown> = {}
  for (const source of sources) {
    if (!source) continue
    for (const [key, value] of Object.entries(source)) {
      if (value !== undefined) out[key] = value
    }
  }
  return out as T
}

/**
 * Descarta las claves `undefined` para que un `style` no pise un valor que venía
 * del `className`. React ignora `undefined`, pero al mergear dos objetos de
 * estilo una clave presente con valor `undefined` sí puede borrar la anterior.
 */
export const mergeStyles = (...styles: Array<CSSProperties | undefined | false>): CSSProperties =>
  mergeDefined<CSSProperties>(...styles)
