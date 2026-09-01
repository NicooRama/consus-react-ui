import { Link } from 'react-router-dom'

import { cx } from '../../utils/cx'
import type { SidebarNavItem } from './appSidebar.interfaces'
import { renderNavIcon } from './appSidebar.utils'

export interface SidebarNavLinkProps {
  item: SidebarNavItem
  active: boolean
  /** Riel de iconos: el nombre se ve al pasar el mouse, no en la fila. */
  rail: boolean
  /** El drawer de mobile se cierra al navegar. */
  onNavigate: () => void
}

/**
 * Una entrada del menú.
 *
 * ─── El nombre no se quita nunca ─────────────────────────────────────────────
 * Ni siquiera en riel: es el nombre accesible del enlace, y un `<a>` que solo
 * contiene un icono decorativo se anuncia como "enlace" a secas. En riel se
 * oculta VISUALMENTE (`sr-only`) y el `title` lo repite para quien ve la
 * pantalla.
 *
 * El `title` nativo y no el `WithTooltip` de la librería a propósito: aquel
 * arrastra `react-tooltip`, que es un peer OPCIONAL, y un sidebar es lo primero
 * que monta cualquier app — no puede convertir una dependencia opcional en
 * obligatoria. Un proyecto que ya la tenga puede envolver el item con su propio
 * tooltip desde `sections`.
 */
export const SidebarNavLink = ({ item, active, rail, onNavigate }: SidebarNavLinkProps) => (
  <Link
    to={item.to}
    aria-current={active ? 'page' : undefined}
    /* El contador entra en el nombre accesible por acá y no dejando que se
       concatene con el del texto visible. Dos razones: en riel la pastilla es un
       punto sin texto, así que el dato se perdía; y sin separador explícito el
       nombre depende de si el motor inserta un espacio entre dos nodos inline —
       Chrome sí, jsdom no— y sale "Stock5" pegado en la mitad de los casos.
       Cumple 2.5.3 (Label in Name): el nombre contiene al texto visible. */
    aria-label={item.badge ? `${item.label}, ${item.badgeLabel ?? item.badge}` : undefined}
    onClick={onNavigate}
    title={rail ? item.label : undefined}
    className={cx(
      'relative flex min-h-[40px] items-center gap-md rounded-md text-sm no-underline transition-colors',
      rail ? 'justify-center px-0' : 'ps-md pe-sm',
      active
        ? 'bg-brand-soft font-semibold text-brand-fg'
        : 'text-fg-muted hover:bg-[var(--consus-bg-neutral-plain-hover)] hover:text-fg',
    )}
  >
    {/* La barra del borde es lo que distingue "estoy acá" de "esto está
        resaltado": el fondo tintado solo no alcanza cuando la fila de al lado
        está en hover y las dos se ven pintadas. */}
    {active && (
      <span
        aria-hidden="true"
        className="absolute inset-y-[10px] start-0 w-[3px] rounded-e-full bg-brand-solid"
      />
    )}

    {renderNavIcon(item.icon)}

    <span className={rail ? 'sr-only' : 'min-w-0 flex-1 truncate'}>{item.label}</span>

    {item.badge && (
      <>
        {rail ? (
          /* En riel no entra el número, pero que HAY algo sí tiene que verse: el
             punto lo dice sin ocupar lugar. */
          <span
            aria-hidden="true"
            className="absolute end-[14px] top-[8px] size-[7px] rounded-full bg-brand-solid"
          />
        ) : (
          <span
            aria-hidden="true"
            className={cx(
              'flex h-[20px] min-w-[20px] flex-none items-center justify-center rounded-full px-xs text-xxs font-bold',
              active ? 'bg-surface text-brand-fg' : 'bg-neutral-soft text-fg-muted',
            )}
          >
            {item.badge}
          </span>
        )}
      </>
    )}
  </Link>
)
