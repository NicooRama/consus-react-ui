import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Card } from '../card/Card'

export interface EmptyMessageCardProps extends ComponentPropsWithoutRef<'div'> {
  message: string
  /** Texto secundario que explica cómo salir del estado vacío. */
  description?: string
  /** Ilustración o icono. Decorativo: se marca `aria-hidden`. */
  illustration?: ReactNode
  /** Acción principal, normalmente un `Button`. */
  action?: ReactNode
}

/**
 * Estado vacío.
 *
 * ─── Accesibilidad ───────────────────────────────────────────────────────────
 * Lleva `role="status"`: un estado vacío casi siempre aparece DESPUÉS de una
 * acción del usuario (filtrar, buscar, borrar el último item). Sin región viva,
 * el lector no anuncia nada y la persona se queda esperando resultados que nunca
 * van a llegar.
 *
 * ─── Container query ─────────────────────────────────────────────────────────
 * El `min-height` se relaja cuando el CONTENEDOR es angosto, no cuando lo es el
 * viewport. v4 usaba `mobileMediaQuery`, así que una card vacía dentro de un
 * panel lateral angosto en desktop igual reservaba 310px de alto.
 */
export const EmptyMessageCard = forwardRef<HTMLDivElement, EmptyMessageCardProps>(
  function EmptyMessageCard(
    { message, description, illustration, action, className = '', ...props },
    ref,
  ) {
    return (
      <Card
        ref={ref}
        container
        elevation={0}
        role="status"
        className={cx(
          'flex w-full flex-col items-center justify-center gap-3 text-center',
          'min-h-[310px] @max-md/card:min-h-0 @max-md/card:py-8',
          className,
        )}
        {...props}
      >
        {illustration && (
          <span aria-hidden="true" className="text-fg-subtle">
            {illustration}
          </span>
        )}
        <p className="text-md font-semibold text-fg-muted">{message}</p>
        {description && <p className="max-w-prose text-sm text-fg-subtle">{description}</p>}
        {action}
      </Card>
    )
  },
)
