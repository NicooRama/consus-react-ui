import { forwardRef, type ComponentPropsWithoutRef, type ReactElement } from 'react'

import { ActiveIndicator } from '../active-indicator/ActiveIndicator'
import { Card } from '../card/Card'
import { cx } from '../../utils/cx'

export interface ListCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onClick'> {
  children: ReactElement | string
  clickeable?: boolean
  onClick?: () => void
  active?: boolean
  className?: string
}

const CONTENT_CLASS = 'card-content w-full py-6 ps-4 pe-6 text-left'

/**
 * Tarjeta de una lista, opcionalmente seleccionable.
 *
 * ─── Qué se arregló ──────────────────────────────────────────────────────────
 * v4 envolvía el contenido en `<div role="button" onClick>`. Un `div` no es
 * enfocable ni se activa con Enter/Espacio, así que la promesa de `role="button"`
 * era falsa: la tarjeta no se podía seleccionar por teclado.
 *
 * Además el rol se declaraba SIEMPRE, incluso sin `onClick` — una tarjeta
 * informativa se anunciaba como accionable.
 *
 * Ahora solo hay botón cuando hay handler, y es un `<button>` real con
 * `aria-current` para comunicar cuál está activa.
 */
export const ListCard = forwardRef<HTMLDivElement, ListCardProps>(function ListCard(
  { children, onClick, active, className = '', clickeable, ...props },
  ref,
) {
  const isInteractive = !!onClick

  return (
    <Card
      ref={ref}
      className={cx('flex p-0', isInteractive && 'clickeable', className)}
      {...props}
    >
      <ActiveIndicator active={active} />
      {isInteractive ? (
        <button
          type="button"
          onClick={onClick}
          aria-current={active || undefined}
          className={cx(CONTENT_CLASS, 'cursor-pointer')}
        >
          {children}
        </button>
      ) : (
        <div className={CONTENT_CLASS}>{children}</div>
      )}
    </Card>
  )
})
