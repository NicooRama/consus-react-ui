import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ElementType } from 'react'

import { cx } from '../../utils/cx'

/**
 * Ancho del gutter horizontal de página.
 *
 * Son `clamp()` y no un par de breakpoints a propósito: el gutter crece con el
 * viewport de forma continua, así que no hay un ancho intermedio en el que el
 * contenido quede pegado al borde esperando el siguiente salto. Es la misma
 * decisión que ya toma la escala tipográfica del sistema.
 */
export type PageGutter = 'sm' | 'md' | 'lg' | 'none'

const GUTTERS: Record<PageGutter, string> = {
  none: '0px',
  sm: 'clamp(12px, 2vw, 16px)',
  md: 'clamp(16px, 4vw, 32px)',
  lg: 'clamp(24px, 6vw, 64px)',
}

export type PageRhythm = 'none' | 'sm' | 'md' | 'lg'

const RHYTHMS: Record<PageRhythm, string> = {
  none: 'py-0',
  sm: 'py-md',
  md: 'py-xlg',
  lg: 'py-x1',
}

export interface PageContainerProps extends ComponentPropsWithoutRef<'div'> {
  /** Gutter horizontal. Publica `--consus-page-gutter` para los hijos. */
  gutter?: PageGutter
  /**
   * Aire vertical. `none` en páginas que arrancan con un `PageHeaderBar`, que
   * trae el suyo.
   */
  rhythm?: PageRhythm
  /** Ancho máximo del contenido. Sin esto la página ocupa todo lo disponible. */
  maxWidth?: number | string
  as?: ElementType
}

/**
 * El contenedor de una página.
 *
 * ─── El contrato del gutter ──────────────────────────────────────────────────
 * Además de aplicar el padding, PUBLICA su ancho como `--consus-page-gutter`.
 * Eso es lo que permite que un elemento hijo se salga del gutter y vuelva a
 * entrar sin conocer su valor: `PageHeaderBar` y `StickyActionBar` leen la misma
 * variable para llegar a los bordes del área de contenido y reponer el padding
 * adentro, así el texto de la barra queda alineado con el de la página.
 *
 * Antes ese número se repetía a mano en cada barra (`-mx-4` / `-mx-8`), y bastaba
 * cambiar el gutter de la página para que todas las barras quedaran corridas.
 *
 * ─── El pie de página ───────────────────────────────────────────────────────
 * Crece para llenar el alto del área de contenido (`flex-1`: el contenido de
 * `AppSidebar` es una columna flex de alto mínimo 100dvh). Si tiene un
 * `StickyActionBar` como hija directa se vuelve columna flex, así la barra queda
 * al fondo aunque el contenido sea corto. Solo en ese caso: una columna flex no
 * colapsa márgenes verticales, y no hace falta cambiarle eso a las demás páginas.
 *
 * ─── Por qué no centra por defecto ───────────────────────────────────────────
 * Una página dentro de un layout con sidebar ya tiene su ancho acotado por el
 * área de contenido; centrarla otra vez le agrega un margen que nadie pidió.
 * `maxWidth` está para las que sí lo necesitan (contenido de lectura larga).
 */
export const PageContainer = forwardRef<HTMLDivElement, PageContainerProps>(
  function PageContainer(
    { gutter = 'md', rhythm = 'md', maxWidth, className = '', style, as, children, ...props },
    ref,
  ) {
    const Component = (as ?? 'div') as ElementType

    return (
      <Component
        ref={ref}
        className={cx(
          'flex-1 px-[var(--consus-page-gutter)]',
          'has-[>[data-consus-sticky-action-bar]]:flex has-[>[data-consus-sticky-action-bar]]:flex-col',
          RHYTHMS[rhythm],
          maxWidth !== undefined && 'mx-auto w-full',
          className,
        )}
        style={
          {
            '--consus-page-gutter': GUTTERS[gutter],
            ...(maxWidth !== undefined
              ? { maxWidth: typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth }
              : null),
            ...style,
          } as CSSProperties
        }
        {...props}
      >
        {children}
      </Component>
    )
  },
)
