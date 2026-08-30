import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties } from 'react'

import { cx } from '../../utils/cx'
import type { Spacing } from '../../utils/types'

const GAPS: Record<Spacing, string> = {
  xxs: 'gap-xxs',
  xs: 'gap-xs',
  sm: 'gap-sm',
  md: 'gap-md',
  lg: 'gap-lg',
  xlg: 'gap-xlg',
  x1: 'gap-x1',
  x2: 'gap-x2',
  x3: 'gap-x3',
  x4: 'gap-x4',
}

export interface AutoGridProps extends ComponentPropsWithoutRef<'div'> {
  /** Ancho mínimo de una columna antes de que la grilla suelte una. */
  minItemWidth?: number | string
  gap?: Spacing
  /**
   * `fill` mantiene las columnas del ancho mínimo y deja el sobrante vacío;
   * `fit` reparte el sobrante entre las que hay. Con pocos items `fit` los
   * estira a lo ancho de la pantalla, que casi nunca es lo que se quiere en un
   * listado de tarjetas.
   */
  mode?: 'fill' | 'fit'
}

/**
 * Grilla responsive sin un solo breakpoint.
 *
 * La cantidad de columnas la decide el ANCHO DISPONIBLE, no el del viewport: la
 * misma grilla dentro de un panel angosto en un monitor grande baja a una
 * columna, cosa que un `sm:grid-cols-2 lg:grid-cols-3` no puede hacer.
 *
 * ─── El `min()` no es opcional ───────────────────────────────────────────────
 * `minmax(min(340px, 100%), 1fr)` y no `minmax(340px, 1fr)`: en un contenedor más
 * angosto que el mínimo, la segunda forma no achica la columna y la grilla
 * desborda horizontalmente. Con `min()` la columna se rinde al ancho disponible.
 *
 * El mínimo viaja por custom property y no por clase interpolada porque el
 * escaneo de Tailwind es estático: `minmax(${min}px, 1fr)` no produciría ninguna
 * clase en el CSS final.
 */
export const AutoGrid = forwardRef<HTMLDivElement, AutoGridProps>(function AutoGrid(
  { minItemWidth = 280, gap = 'md', mode = 'fill', className = '', style, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx(
        'grid',
        GAPS[gap],
        mode === 'fill'
          ? 'grid-cols-[repeat(auto-fill,minmax(min(var(--consus-auto-grid-min),100%),1fr))]'
          : 'grid-cols-[repeat(auto-fit,minmax(min(var(--consus-auto-grid-min),100%),1fr))]',
        className,
      )}
      style={
        {
          '--consus-auto-grid-min':
            typeof minItemWidth === 'number' ? `${minItemWidth}px` : minItemWidth,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {children}
    </div>
  )
})
