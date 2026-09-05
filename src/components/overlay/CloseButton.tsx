import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'

export interface CloseButtonProps extends ComponentPropsWithoutRef<'button'> {
  /** Nombre accesible. Sin texto visible, es lo único que anuncia el lector. */
  'aria-label'?: string
}

/**
 * La X de un overlay.
 *
 * ─── Por qué SVG inline y no `IconButton` ────────────────────────────────────
 * `IconButton` recibe un `IconProp` de FontAwesome, así que usarlo acá haría
 * que abrir un modal arrastre el paquete de íconos. Un overlay es de las piezas
 * que más se montan y la X es un solo trazo: no vale una dependencia.
 *
 * Mide 32px y no 24: es el objetivo táctil mínimo cómodo, y en un overlay la X
 * suele estar contra el borde, donde errarle cierra o no cierra.
 */
export const CloseButton = forwardRef<HTMLButtonElement, CloseButtonProps>(function CloseButton(
  { className = '', 'aria-label': ariaLabel = 'Cerrar', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      className={cx(
        'inline-flex size-8 flex-none cursor-pointer items-center justify-center rounded-md',
        'border-none bg-transparent text-fg-subtle',
        'hover:bg-neutral-plain-hover hover:text-fg',
        'transition-colors duration-[var(--consus-dur-fast)]',
        className,
      )}
      {...props}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </button>
  )
})
