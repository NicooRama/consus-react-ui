import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface ContextSwitcherProps extends Omit<ComponentPropsWithoutRef<'button'>, 'value'> {
  /**
   * Qué eje se cambia: "Juego", "Sucursal", "Espacio de trabajo".
   *
   * Va arriba y en minúscula versalita. Sin él, el disparador muestra un nombre
   * suelto y no se entiende que sea cambiable ni de qué.
   */
  eyebrow: string
  /** El contexto activo. */
  value: ReactNode
  /** Logo o avatar del contexto. */
  media?: ReactNode
}

/**
 * Selector de contexto global.
 *
 * ─── Contra un `Select` ──────────────────────────────────────────────────────
 * Un select cambia un dato del formulario. Esto cambia qué está mirando toda la
 * pantalla, así que se ve distinto a propósito: si pareciera un campo más,
 * pasaría por uno y nadie entendería por qué cambió el resto.
 *
 * ─── Solo el disparador ──────────────────────────────────────────────────────
 * Acá está el botón, no la lista. Con pocos contextos va un `Menu`; con muchos,
 * un `Combobox` con búsqueda; en mobile, un `BottomSheet`. Cuál corresponde
 * depende de cuántos haya, y el componente no puede decidirlo por el consumidor.
 */
export const ContextSwitcher = forwardRef<HTMLButtonElement, ContextSwitcherProps>(
  function ContextSwitcher({ eyebrow, value, media, className = '', ...props }, ref) {
    return (
      <button
        ref={ref}
        type="button"
        className={cx(
          'inline-flex cursor-pointer items-center gap-2.5 rounded-full py-1.5 pr-3.5 pl-2',
          'border border-line bg-surface-sunken',
          'transition-colors duration-[var(--consus-dur-fast)] hover:border-line-strong',
          className,
        )}
        {...props}
      >
        {media !== undefined && <span className="flex-none">{media}</span>}
        <span className="flex flex-col items-start leading-[1.15]">
          <span className="text-[9px] font-bold tracking-[0.1em] text-fg-subtle uppercase">
            {eyebrow}
          </span>
          <span className="text-sm font-bold text-fg">{value}</span>
        </span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="flex-none text-fg-subtle"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    )
  },
)
