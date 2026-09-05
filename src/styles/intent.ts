import type { ConsusIntent } from '../utils/types'

/**
 * Mapas de clase por intent.
 *
 * Las clases van escritas COMPLETAS y no interpoladas: el scanner de Tailwind
 * lee los archivos como texto plano, así que `bg-${intent}-solid` no produce
 * ninguna clase en el CSS final.
 *
 * Vivir en un solo archivo evita que cada componente repita las seis variantes
 * y que se desincronicen cuando se agrega un intent.
 */

/**
 * Fondo saturado + texto sobre él.
 *
 * El texto sale de `text-fg-on-{intent}-solid` y no del `text-fg-on-solid`
 * único: no todas las pinturas tienen la misma luminosidad. En dark los solids
 * son el paso {500} y ahí el blanco cae a 2.4:1 sobre naranja o ámbar, así que
 * el token de cada intent resuelve a blanco o a tinta según su propio fondo.
 * Los pares están verificados en `styles/tokens/contrast.test.ts`.
 */
export const INTENT_SOLID: Record<ConsusIntent, string> = {
  brand: 'bg-brand-solid text-fg-on-brand-solid',
  neutral: 'bg-neutral-solid text-fg-on-neutral-solid',
  danger: 'bg-danger-solid text-fg-on-danger-solid',
  success: 'bg-success-solid text-fg-on-success-solid',
  warning: 'bg-warning-solid text-fg-on-warning-solid',
  info: 'bg-info-solid text-fg-on-info-solid',
}

/** Fondo teñido + texto del intent. Par validado ≥4.5:1 en ambos modos. */
export const INTENT_SOFT: Record<ConsusIntent, string> = {
  brand: 'bg-brand-soft text-brand-fg',
  neutral: 'bg-neutral-soft text-neutral-fg',
  danger: 'bg-danger-soft text-danger-fg',
  success: 'bg-success-soft text-success-fg',
  warning: 'bg-warning-soft text-warning-fg',
  info: 'bg-info-soft text-info-fg',
}

/** Solo el color de texto. */
export const INTENT_FG: Record<ConsusIntent, string> = {
  brand: 'text-brand-fg',
  neutral: 'text-neutral-fg',
  danger: 'text-danger-fg',
  success: 'text-success-fg',
  warning: 'text-warning-fg',
  info: 'text-info-fg',
}

/** Solo el color de borde. */
export const INTENT_BORDER: Record<ConsusIntent, string> = {
  brand: 'border-brand-line',
  neutral: 'border-neutral-line',
  danger: 'border-danger-line',
  success: 'border-success-line',
  warning: 'border-warning-line',
  info: 'border-info-line',
}

/** Solo el fondo saturado, sin fijar el color de texto. */
export const INTENT_BG: Record<ConsusIntent, string> = {
  brand: 'bg-brand-solid',
  neutral: 'bg-neutral-solid',
  danger: 'bg-danger-solid',
  success: 'bg-success-solid',
  warning: 'bg-warning-solid',
  info: 'bg-info-solid',
}

/**
 * Relleno de un SVG hijo, al hacer hover sobre el contenedor.
 *
 * `fill` en vez de `color` porque los paths de FontAwesome traen `fill`
 * explícito, que le gana a `currentColor` heredado.
 */
export const INTENT_HOVER_FILL: Record<ConsusIntent, string> = {
  brand: 'hover:[&_path]:fill-brand-solid',
  neutral: 'hover:[&_path]:fill-neutral-solid',
  danger: 'hover:[&_path]:fill-danger-solid',
  success: 'hover:[&_path]:fill-success-solid',
  warning: 'hover:[&_path]:fill-warning-solid',
  info: 'hover:[&_path]:fill-info-solid',
}

/** Igual que `INTENT_HOVER_FILL`, pero para el estado activo persistente. */
export const INTENT_ACTIVE_FILL: Record<ConsusIntent, string> = {
  brand: '[&_path]:fill-brand-solid',
  neutral: '[&_path]:fill-neutral-solid',
  danger: '[&_path]:fill-danger-solid',
  success: '[&_path]:fill-success-solid',
  warning: '[&_path]:fill-warning-solid',
  info: '[&_path]:fill-info-solid',
}
