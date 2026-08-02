import { forwardRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type CardElevation = 0 | 1 | 2 | 3

export interface CardProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * Elevación. En claro se marca con sombra; en oscuro, con luminosidad de la
   * superficie más un borde interior — una sombra sobre fondo negro no se ve.
   * Los tokens `--consus-shadow-*` ya resuelven esa diferencia.
   */
  elevation?: CardElevation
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

const ELEVATIONS: Record<CardElevation, string> = {
  0: 'shadow-none',
  1: 'shadow-[var(--consus-shadow-1)]',
  2: 'shadow-[var(--consus-shadow-2)]',
  3: 'shadow-[var(--consus-shadow-3)]',
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { children, className = '', elevation = 1, container = false, as, ...props },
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
