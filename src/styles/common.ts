/**
 * Media query de ancho mobile.
 *
 * ─── Qué cambió en v5 ────────────────────────────────────────────────────────
 * Era un helper para interpolar dentro de un bloque de styled-components, y
 * recibía el `theme` como parámetro para leer el breakpoint. Ahora devuelve la
 * media query directamente: el breakpoint es una constante del sistema, no un
 * valor que dependa de un contexto de React.
 *
 * El parámetro se mantiene aceptado e ignorado para que las llamadas existentes
 * sigan compilando. Se elimina en v6.
 *
 * ─── Qué usar en su lugar ────────────────────────────────────────────────────
 * En CSS: `@media (max-width: 48rem)`, o la variante `max-mobile:` de Tailwind.
 *
 * Mejor aún: una **container query**. Un componente dentro de un panel angosto
 * en un monitor grande necesita adaptarse a SU contenedor, no al viewport — que
 * es exactamente lo que una media query no puede resolver. Ver `Card`
 * (prop `container`), `InputFrame` y `EmptyMessageCard`.
 */
export const MOBILE_MAX_PX = 768

export const mobileMediaQuery = (_props?: unknown): string =>
  `@media (max-width: ${MOBILE_MAX_PX}px)`
