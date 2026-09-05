import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import type { ConsusIntent } from '../../utils/types'
import { INTENT_SOLID } from '../../styles/intent'

export interface FabProps extends ComponentPropsWithoutRef<'button'> {
  icon?: ReactNode
  /**
   * Etiqueta visible.
   *
   * Cuando falta, el botón queda circular y `aria-label` pasa a ser
   * obligatorio: un FAB redondo sin texto no tiene nombre accesible, y un
   * ícono no lo provee.
   */
  children?: ReactNode
  intent?: ConsusIntent
  /** Fija el botón al borde inferior de la ventana. */
  floating?: boolean
}

/**
 * Botón de acción principal.
 *
 * ─── Uno por pantalla ────────────────────────────────────────────────────────
 * Flota por encima del contenido y tapa lo que está debajo. Dos compiten entre
 * sí y ninguno se lee como "la" acción; la segunda va en la barra de la página.
 *
 * ─── Por qué `bottom` usa una variable ───────────────────────────────────────
 * En flotante se apoya sobre `--consus-fab-offset`, que la pantalla ajusta
 * cuando hay una `MobileNavBar` abajo. Con un valor fijo, el FAB queda encima
 * de la barra de navegación justo en las pantallas donde conviven.
 */
export const Fab = forwardRef<HTMLButtonElement, FabProps>(function Fab(
  { icon, children, intent = 'brand', floating = false, className = '', ...props },
  ref,
) {
  const iconOnly = children === undefined

  return (
    <button
      ref={ref}
      type="button"
      className={cx(
        'inline-flex cursor-pointer items-center justify-center gap-sm border-none',
        'rounded-full text-xs font-bold shadow-2',
        'transition-transform duration-[var(--consus-dur-fast)] active:scale-95',
        iconOnly ? 'size-14' : 'h-[42px] px-[18px]',
        INTENT_SOLID[intent],
        floating &&
          'fixed right-lg bottom-[var(--consus-fab-offset,var(--consus-space-6))] z-[var(--consus-z-sticky)]',
        className,
      )}
      {...props}
    >
      {icon !== undefined && <span aria-hidden={!iconOnly}>{icon}</span>}
      {children}
    </button>
  )
})
