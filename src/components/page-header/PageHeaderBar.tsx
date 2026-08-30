import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Heading } from '../heading/Heading'
import { Text } from '../text/Text'

/**
 * Cuándo la barra queda pegada al tope.
 *
 * `desktop` es el default y no `always`: fija en un teléfono, una barra con
 * título, búsqueda, filtros y controles de vista se lleva un tercio de la
 * pantalla, y lo que queda para los resultados es una rendija. En desktop el
 * costo es una franja y el beneficio es tener los filtros a mano mientras se
 * recorre una lista larga.
 */
export type PageHeaderSticky = 'desktop' | 'always' | 'never'

const STICKY: Record<PageHeaderSticky, string> = {
  never: '',
  always: 'sticky top-0 z-[var(--consus-z-sticky)]',
  /* `md` (768px) es el mismo corte que `useIsMobile`. Va en CSS y no en JS a
     propósito: resuelto en JS, el primer render del servidor siempre dice
     "desktop" y la barra salta de posición al hidratar. */
  desktop: 'md:sticky md:top-0 md:z-[var(--consus-z-sticky)]',
}

export interface PageHeaderBarProps extends ComponentPropsWithoutRef<'div'> {
  sticky?: PageHeaderSticky
  /** Contenido a sangre, sin el padding interno. Para una barra de imagen. */
  bleed?: boolean
  children?: ReactNode
}

/**
 * La barra de encabezado de una página: de qué es la pantalla y qué se puede
 * hacer con lo que muestra.
 *
 * ─── Cómo llega a los bordes ─────────────────────────────────────────────────
 * Cancela el gutter de la página con un margen negativo y lo repone como padding
 * propio. El resultado es una franja de fondo que llega a los dos bordes del
 * área de contenido, con su texto alineado con el del contenido que scrollea por
 * debajo.
 *
 * El ancho del gutter NO está escrito acá: se lee de `--consus-page-gutter`, que
 * publica `PageContainer`. Sin un `PageContainer` arriba, el fallback `0px` deja
 * la barra alineada con su contenedor en vez de romper el layout.
 *
 * ─── Anatomía ────────────────────────────────────────────────────────────────
 *     PageHeaderBar
 *       PageHeaderRow align="end"      → título + búsqueda / acción principal
 *         PageHeaderTitle
 *         ...acciones
 *       PageHeaderRow align="center"   → filtros + controles de vista
 *         LabeledControl label="Comparar">…
 *         LabeledControl label="Vista">…
 */
export const PageHeaderBar = forwardRef<HTMLDivElement, PageHeaderBarProps>(
  function PageHeaderBar({ sticky = 'desktop', bleed = false, className = '', children, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cx(
          'border-b border-line-muted bg-surface shadow-sm',
          'mx-[calc(var(--consus-page-gutter,0px)*-1)]',
          !bleed && 'px-[var(--consus-page-gutter,0px)]',
          STICKY[sticky],
          className,
        )}
        {...props}
      >
        <div className={cx('flex flex-col gap-md', !bleed && 'py-md')}>{children}</div>
      </div>
    )
  },
)

export type PageHeaderRowAlign = 'end' | 'center' | 'start' | 'baseline'

const ROW_ALIGN: Record<PageHeaderRowAlign, string> = {
  end: 'items-end',
  center: 'items-center',
  start: 'items-start',
  baseline: 'items-baseline',
}

export interface PageHeaderRowProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * `end` para la fila del título: la búsqueda queda apoyada sobre la misma
   * línea de base que el título, aunque el bloque de título sea más alto por
   * llevar subtítulo.
   */
  align?: PageHeaderRowAlign
  children?: ReactNode
}

/**
 * Una fila del encabezado: un bloque a la izquierda, otro a la derecha, y el
 * espacio entre ellos.
 *
 * Envuelve siempre (`flex-wrap`): cuando el ancho no da, el bloque derecho baja
 * entero a su propio renglón en vez de aplastar al título.
 */
export const PageHeaderRow = forwardRef<HTMLDivElement, PageHeaderRowProps>(function PageHeaderRow(
  { align = 'center', className = '', children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('flex flex-wrap justify-between gap-lg', ROW_ALIGN[align], className)}
      {...props}
    >
      {children}
    </div>
  )
})

export interface PageHeaderTitleProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  title: ReactNode
  /**
   * La línea de contexto bajo el título: cuántos resultados hay, contra qué se
   * está comparando. Es la que responde "¿esto que estoy viendo, qué es?".
   */
  subtitle?: ReactNode
  /** Lo que va ARRIBA del título: un breadcrumb, la sección a la que pertenece. */
  eyebrow?: ReactNode
  /**
   * `1` porque es el encabezado de la página. El tamaño es una decisión visual
   * y viaja aparte; el nivel es estructura, y lo usan el lector de pantalla y el
   * buscador para saber de qué trata la pantalla.
   */
  headingLevel?: 1 | 2 | 3
}

export const PageHeaderTitle = forwardRef<HTMLDivElement, PageHeaderTitleProps>(
  function PageHeaderTitle(
    { title, subtitle, eyebrow, headingLevel = 1, className = '', ...props },
    ref,
  ) {
    return (
      <div ref={ref} className={cx('flex min-w-0 flex-col gap-xxs', className)} {...props}>
        {eyebrow}
        <Heading level={headingLevel} size="lg" color="solid">
          {title}
        </Heading>
        {subtitle && (
          <Text size="xs" color="subtle">
            {subtitle}
          </Text>
        )}
      </div>
    )
  },
)
