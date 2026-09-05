import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export interface MobileNavItem {
  id: string
  label: string
  icon?: ReactNode
  /** Contador. `0` no se dibuja: un cero no es una notificación. */
  badge?: number
}

export interface MobileNavBarProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'onChange'> {
  items: MobileNavItem[]
  value: string
  onChange: (id: string) => void
  /** Nombre del landmark. Puede haber más de una navegación en la página. */
  label?: string
}

/**
 * Barra de navegación inferior.
 *
 * ─── Solo destinos, nunca acciones ───────────────────────────────────────────
 * Es un `<nav>`: cada entrada lleva a un lugar. Meter "Crear" acá mezcla
 * navegación con acción, y quien vuelve a la barra buscando dónde estaba se
 * encuentra con que un botón hizo algo. Para acciones está el `Fab`.
 *
 * ─── De tres a cinco ─────────────────────────────────────────────────────────
 * Con seis o más, cada objetivo baja de los 44px que necesita un pulgar y las
 * etiquetas se cortan. El límite no se fuerza por código porque a veces el
 * consumidor tiene una razón, pero pasarse se nota.
 *
 * ─── La marca de activo ──────────────────────────────────────────────────────
 * La entrada activa lleva `aria-current="page"` y una barrita arriba, además
 * del color. El color solo no distingue el destino actual para quien no lo ve.
 * La barrita está SIEMPRE, transparente cuando no aplica: si apareciera y
 * desapareciera, el ícono saltaría un par de píxeles al cambiar de pestaña.
 */
export const MobileNavBar = forwardRef<HTMLElement, MobileNavBarProps>(function MobileNavBar(
  { items, value, onChange, label = 'Navegación principal', className = '', ...props },
  ref,
) {
  return (
    <nav
      ref={ref}
      aria-label={label}
      className={cx('flex items-stretch border-t border-line-muted bg-surface', className)}
      {...props}
    >
      {items.map((item) => {
        const active = item.id === value
        return (
          <button
            key={item.id}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => onChange(item.id)}
            className={cx(
              'relative flex h-14 flex-1 cursor-pointer flex-col items-center justify-center gap-1',
              'border-none bg-transparent text-[10px]',
              'transition-colors duration-[var(--consus-dur-fast)]',
              active ? 'font-bold text-brand-fg' : 'font-semibold text-fg-subtle hover:text-fg',
            )}
          >
            <span
              aria-hidden="true"
              className={cx(
                'h-[3px] w-5 rounded-full',
                active ? 'bg-brand-solid' : 'bg-transparent',
              )}
            />
            {item.icon !== undefined && <span aria-hidden="true">{item.icon}</span>}
            <span>{item.label}</span>
            {item.badge !== undefined && item.badge > 0 && (
              <span
                className={cx(
                  'absolute top-2 right-[calc(50%-20px)] min-w-4 rounded-full px-1',
                  'bg-danger-solid text-center text-[10px] font-bold text-fg-on-danger-solid',
                )}
              >
                {item.badge}
              </span>
            )}
          </button>
        )
      })}
    </nav>
  )
})
