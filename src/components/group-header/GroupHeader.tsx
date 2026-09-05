import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface GroupHeaderProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  title: ReactNode
  /** Cuántos elementos hay debajo. Ya formateado: "12 entradas". */
  count?: ReactNode
  /** Nivel real del encabezado dentro de la página. */
  headingLevel?: 2 | 3 | 4
  /** Acciones a la derecha, después del contador. */
  children?: ReactNode
}

/**
 * Encabezado de un grupo dentro de una lista larga.
 *
 * ─── Por qué es un encabezado de verdad ──────────────────────────────────────
 * Sale como `<h2>`/`<h3>`/`<h4>` y no como un `<span>` en negrita. Un lector
 * navega por encabezados: es LA forma de saltar entre grupos en una lista de
 * doscientos elementos. Con un span, esa navegación no existe y hay que
 * recorrer todo.
 *
 * `headingLevel` es explícito porque el nivel correcto depende de qué hay
 * arriba en la página, y el componente no puede saberlo.
 *
 * ─── La línea ────────────────────────────────────────────────────────────────
 * Se estira para ocupar el hueco entre el título y el contador. Es decorativa
 * (`aria-hidden`): agrupa visualmente, y el agrupamiento real ya lo da el
 * encabezado.
 */
export const GroupHeader = forwardRef<HTMLDivElement, GroupHeaderProps>(function GroupHeader(
  { title, count, headingLevel = 3, children, className = '', ...props },
  ref,
) {
  const Heading = `h${headingLevel}` as const

  return (
    <div ref={ref} className={cx('flex items-center gap-2.5', className)} {...props}>
      <Heading className="m-0 text-sm font-bold text-fg">{title}</Heading>
      <span aria-hidden="true" className="h-px flex-1 bg-line-muted" />
      {count !== undefined && <span className="text-xxs font-semibold text-fg-subtle">{count}</span>}
      {children}
    </div>
  )
})
