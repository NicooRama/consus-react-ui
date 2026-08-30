import { forwardRef, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Heading } from '../heading/Heading'
import { Text } from '../text/Text'

export interface EmptyStateProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  title: ReactNode
  /** Qué hacer para salir del estado vacío. Una frase, no un párrafo. */
  description?: ReactNode
  /**
   * Icono o ilustración. Se envuelve en un círculo y se marca `aria-hidden`: es
   * decorativo, el título ya dice qué pasa.
   */
  icon?: ReactNode
  /** La acción que resuelve el vacío: crear el primero, limpiar los filtros. */
  action?: ReactNode
  /** Dato de contexto al pie, más chico que la acción. */
  footer?: ReactNode
  /**
   * `dashed` es un hueco a llenar — todavía no elegiste, todavía no cargaste
   * nada. `plain` es un resultado legítimo que dio vacío: una búsqueda sin
   * coincidencias no es algo que el usuario tenga que completar.
   */
  variant?: 'dashed' | 'plain'
  /** Nivel del encabezado. El vacío reemplaza contenido, no encabeza la página. */
  headingLevel?: 2 | 3 | 4
  minHeight?: number | string
}

/**
 * El estado vacío de un listado, una grilla o un panel de resultados.
 *
 * ─── Accesibilidad ───────────────────────────────────────────────────────────
 * Lleva `role="status"`: un estado vacío casi siempre aparece DESPUÉS de una
 * acción — filtrar, buscar, borrar el último item. Sin región viva, el lector no
 * anuncia nada y la persona se queda esperando resultados que no van a llegar.
 *
 * ─── Por qué no es una `EmptyMessageCard` ────────────────────────────────────
 * Aquella es una `Card`: una superficie con el mismo peso visual que el
 * contenido real. Sirve cuando el vacío ocupa el lugar de UNA tarjeta. Esto
 * ocupa el lugar de la GRILLA entera, y ahí una superficie sólida del tamaño de
 * la pantalla pesa más que lo que está reemplazando. El borde punteado dice lo
 * mismo sin gritarlo.
 */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  {
    title,
    description,
    icon,
    action,
    footer,
    variant = 'dashed',
    headingLevel = 2,
    minHeight = 280,
    className = '',
    style,
    ...props
  },
  ref,
) {
  return (
    <div
      ref={ref}
      role="status"
      className={cx(
        'flex min-h-[var(--consus-empty-min-h)] flex-col items-center justify-center gap-sm rounded-xl p-md text-center',
        variant === 'dashed' && 'border border-dashed border-line bg-surface',
        className,
      )}
      style={
        {
          '--consus-empty-min-h': typeof minHeight === 'number' ? `${minHeight}px` : minHeight,
          ...style,
        } as CSSProperties
      }
      {...props}
    >
      {icon && (
        <span
          aria-hidden="true"
          className="flex h-16 w-16 items-center justify-center rounded-full bg-canvas text-fg opacity-40"
        >
          {icon}
        </span>
      )}
      <div className="flex max-w-[420px] flex-col gap-xxs">
        <Heading level={headingLevel} size="lg" weight="bold">
          {title}
        </Heading>
        {description && (
          <Text size="sm" color="subtle" pretty>
            {description}
          </Text>
        )}
      </div>
      {action}
      {footer && <div className="mt-xs">{footer}</div>}
    </div>
  )
})
