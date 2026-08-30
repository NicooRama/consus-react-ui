import { forwardRef, type ComponentPropsWithoutRef, type ElementType } from 'react'

import { cx } from '../../utils/cx'

export interface VisuallyHiddenProps extends ComponentPropsWithoutRef<'span'> {
  as?: ElementType
}

/**
 * Texto que solo existe para el lector de pantalla.
 *
 * ─── Cuándo hace falta ───────────────────────────────────────────────────────
 * Cuando algo se comunica visualmente por posición, color o forma, y esa señal
 * no existe para quien no la ve:
 *
 *     <Badge intent="danger">Vencido<VisuallyHidden> — estado de la factura</VisuallyHidden></Badge>
 *     <Button iconOnly>…<VisuallyHidden>Eliminar lista</VisuallyHidden></Button>
 *
 * ─── Por qué no `display: none` ni `visibility: hidden` ──────────────────────
 * Los dos sacan el elemento del árbol de accesibilidad: el lector tampoco lo ve.
 * El truco correcto es recortarlo a un píxel dejándolo en el flujo, que es lo
 * que hace la utility `sr-only`.
 *
 * Preferir un `aria-label` cuando el elemento no tiene texto propio. Esto es
 * para AGREGAR contexto a un texto que sí existe — un `aria-label` en ese caso
 * REEMPLAZA al contenido y se pierde lo que ya decía.
 */
export const VisuallyHidden = forwardRef<HTMLSpanElement, VisuallyHiddenProps>(
  function VisuallyHidden({ as, className = '', children, ...props }, ref) {
    const Component = (as ?? 'span') as ElementType

    return (
      <Component ref={ref} className={cx('sr-only', className)} {...props}>
        {children}
      </Component>
    )
  },
)
