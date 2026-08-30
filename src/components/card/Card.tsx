import { forwardRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react'

import type { Spacing } from '../../utils/types'
import { cx } from '../../utils/cx'

export type CardElevation = 0 | 1 | 2 | 3
export type CardPadding = Spacing | 'none'
export type CardRadius = 'md' | 'lg' | 'xl'
export type CardDirection = 'column' | 'row'

const ELEVATIONS: Record<CardElevation, string> = {
  0: 'shadow-none',
  1: 'shadow-[var(--consus-shadow-1)]',
  2: 'shadow-[var(--consus-shadow-2)]',
  3: 'shadow-[var(--consus-shadow-3)]',
}

/* Clases literales completas: el scanner de Tailwind no resuelve interpolaciones. */
const PADDINGS: Record<CardPadding, string> = {
  none: 'p-0',
  xxs: 'p-xxs',
  xs: 'p-xs',
  sm: 'p-sm',
  md: 'p-md',
  lg: 'p-lg',
  xlg: 'p-xlg',
  x1: 'p-x1',
  x2: 'p-x2',
  x3: 'p-x3',
  x4: 'p-x4',
}

const RADII: Record<CardRadius, string> = {
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
}

export interface CardProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * Elevación. En claro se marca con sombra; en oscuro, con luminosidad de la
   * superficie más un borde interior — una sombra sobre fondo negro no se ve.
   * Los tokens `--consus-shadow-*` ya resuelven esa diferencia.
   */
  elevation?: CardElevation
  /**
   * Padding interno. `none` para tarjetas armadas por secciones, donde el
   * padding lo pone cada `CardSection` y no la tarjeta.
   *
   * Sin especificar usa `--consus-card-padding`, que vive en la capa
   * `components` — así cualquier `className` con padding le sigue ganando.
   */
  padding?: CardPadding
  /** `row` para la vista de lista: la misma tarjeta con el reparto horizontal. */
  direction?: CardDirection
  /**
   * Recorta el contenido al radio.
   *
   * Hace falta cuando una sección llega a los bordes —una franja de imagen
   * arriba, un pie con otro fondo abajo—: sin esto el fondo de la sección pisa
   * la esquina redondeada. No está por defecto porque también recorta lo que
   * quiera salirse a propósito: un popover, un tooltip, un badge en el borde.
   */
  clip?: boolean
  /**
   * La tarjeta entera es accionable. El borde se tiñe al pasar el mouse.
   *
   * No agrega `onClick` ni `cursor-pointer`: si la tarjeta navega, adentro tiene
   * que haber un `<a>` de verdad. Una tarjeta con `onClick` en un `<div>` no se
   * puede abrir en otra pestaña, no la ve el buscador y no la alcanza el teclado.
   */
  interactive?: boolean
  /** Pisa el radio del token. Para tarjetas que quieren leerse más blandas. */
  radius?: CardRadius
  /**
   * Habilita container queries en el contenido (`@container/card`).
   *
   * Es lo que permite que una Card adapte su layout interno al ANCHO QUE OCUPA
   * y no al del viewport: la misma Card en una grilla de 3 columnas y en un
   * detalle a pantalla completa se reacomoda sola.
   */
  container?: boolean
  /** Elemento a renderizar. `article` o `section` cuando la card es contenido real. */
  as?: ElementType
  children?: ReactNode
}

/**
 * La superficie de contenido del sistema: un bloque con fondo, borde, radio y
 * una sombra apenas perceptible.
 *
 * ─── Qué cambió en v5.1 ──────────────────────────────────────────────────────
 * Era `display: inline-block` con `height: fit-content`. Las dos cosas peleaban
 * contra todos sus usos: un `inline-block` no llena la celda de grilla que le
 * toca, y el `fit-content` anula el `align-items: stretch` que haría que las
 * tarjetas de una fila midieran lo mismo. La prueba estaba en los call-sites —
 * prácticamente todos empezaban con `className="flex …"`, `"grid h-auto …"` o
 * `"h-full w-full"` para deshacerlo.
 *
 * Ahora es `flex` en columna y sin alto forzado, que es lo que cada uno estaba
 * reconstruyendo a mano. Los overrides existentes siguen funcionando: la base
 * vive en `@layer components`, así que cualquier utility pasada por `className`
 * le gana.
 *
 * ─── Tarjetas armadas por secciones ──────────────────────────────────────────
 * Con `padding="none"` y `clip`, la tarjeta deja de poner espaciado y cada
 * `CardSection` pone el suyo. Es el armado que necesita una tarjeta con franja
 * de imagen arriba y pie con otro fondo abajo.
 *
 *     <Card padding="none" clip as="article">
 *       <CardSection>…</CardSection>
 *       <CardSection tone="sunken" divider="top" pushToEnd spread>…</CardSection>
 *     </Card>
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    children,
    className = '',
    elevation = 1,
    padding,
    direction = 'column',
    clip = false,
    interactive = false,
    radius,
    container = false,
    as,
    ...props
  },
  ref,
) {
  const Component = (as ?? 'div') as ElementType

  return (
    <Component
      ref={ref}
      className={cx(
        // La base vive en `styles/components.css` (@layer components) para que
        // cualquier utility pasada por `className` pueda pisarla.
        'consus-card',
        ELEVATIONS[elevation],
        padding && PADDINGS[padding],
        direction === 'row' && 'flex-row flex-wrap items-stretch',
        clip && 'overflow-hidden',
        radius && RADII[radius],
        interactive && 'transition-colors hover:border-brand-line',
        container && '@container/card',
        className,
      )}
      data-testid="card"
      {...props}
    >
      {children}
    </Component>
  )
})

export type CardSectionTone = 'plain' | 'sunken'
export type CardSectionDivider = 'none' | 'top' | 'bottom'

export interface CardSectionProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * `sunken` separa la sección del cuerpo con un fondo apenas más oscuro, para
   * cuando es la conclusión de la tarjeta: un veredicto, un total.
   * `plain` deja solo la línea, para cuando es una barra de acciones.
   */
  tone?: CardSectionTone
  divider?: CardSectionDivider
  padding?: CardPadding
  /**
   * Empuja la sección al fondo de la tarjeta.
   *
   * Es lo que alinea los pies entre tarjetas: en una grilla donde las tarjetas
   * miden lo mismo pero sus cuerpos no, sin esto el pie de cada una queda a
   * distinta altura y la fila deja de leerse en horizontal.
   */
  pushToEnd?: boolean
  /** Reparte el contenido a los extremos: el resumen y las acciones. */
  spread?: boolean
  children?: ReactNode
}

const SECTION_PADDINGS: Record<CardPadding, string> = {
  none: 'p-0',
  xxs: 'p-xxs',
  xs: 'p-xs',
  sm: 'p-sm',
  md: 'p-md',
  lg: 'p-lg',
  xlg: 'p-xlg',
  x1: 'p-x1',
  x2: 'p-x2',
  x3: 'p-x3',
  x4: 'p-x4',
}

/**
 * Una banda dentro de una `Card`: cabecera, cuerpo o pie.
 *
 * Solo tiene sentido dentro de una `Card padding="none"`. Con la tarjeta ya
 * poniendo su propio padding, las secciones lo duplican.
 */
export const CardSection = forwardRef<HTMLDivElement, CardSectionProps>(function CardSection(
  {
    tone = 'plain',
    divider = 'none',
    padding = 'md',
    pushToEnd = false,
    spread = false,
    className = '',
    children,
    ...props
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        SECTION_PADDINGS[padding],
        tone === 'sunken' && 'bg-canvas',
        divider === 'top' && 'border-t border-line-muted',
        divider === 'bottom' && 'border-b border-line-muted',
        pushToEnd && 'mt-auto',
        spread && 'flex flex-wrap items-center justify-between gap-sm',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
})
