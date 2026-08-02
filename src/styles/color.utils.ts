/**
 * Manipulación de color con `color-mix()` nativo, reemplazando a `polished`.
 *
 * ─── Por qué se fue polished ─────────────────────────────────────────────────
 * Desde v5 los colores del theme son referencias `var(--consus-*)`, no hex.
 * `polished` parsea el string en tiempo de render y lanza excepción con un
 * `var()` — no puede saber a qué resuelve, porque eso lo decide el navegador.
 *
 * `color-mix()` opera sobre `var()` porque se evalúa en el motor de CSS. Y tiene
 * una propiedad que `polished` nunca pudo tener: **se recalcula solo al cambiar
 * de modo**. Un `darken(0.1, azul)` congelaba un hex en el CSS; un
 * `shade(var(--x), 0.1)` sigue al token cuando `[data-theme='dark']` lo cambia.
 *
 * Se mezcla en `oklab` y no en `srgb`: la interpolación es perceptualmente
 * uniforme, así que un 10% de oscurecimiento se percibe igual en un amarillo
 * que en un azul. En sRGB el amarillo se ensucia mucho antes.
 */

/** Oscurece mezclando con negro. `amount` va de 0 a 1. */
export const shade = (color: string, amount: number): string =>
  `color-mix(in oklab, ${color} ${Math.round((1 - amount) * 100)}%, black)`

/** Aclara mezclando con blanco. `amount` va de 0 a 1. */
export const tint = (color: string, amount: number): string =>
  `color-mix(in oklab, ${color} ${Math.round((1 - amount) * 100)}%, white)`

/** Aplica transparencia. `amount` es la opacidad resultante (0 a 1). */
export const alpha = (color: string, amount: number): string =>
  `color-mix(in oklab, ${color} ${Math.round(amount * 100)}%, transparent)`
