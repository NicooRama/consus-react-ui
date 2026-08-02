import { forwardRef, useEffect, useId, useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons'

import { cx } from '../../utils/cx'
import { Icon, type IconInterface } from '../icon/Icon'
import { fontAwesomeToIcon } from '../icon/icon.utils'
import { HamburgerButton } from './HamburgerButton'
import { useSidebar } from './SidebarContext'
import type { SidebarButton } from './sidebar.interfaces'

export interface SidebarSection {
  title?: string
  buttons: SidebarButton[]
}

export interface LeftSidebarProps {
  sections: SidebarSection[]
  /** Id del botón activo. Se comunica con `aria-current="page"`. */
  active?: string
  /** Marca o logo, arriba de todo. */
  brand?: ReactNode
  /** Contenido al pie: menú de usuario, versión, etc. */
  footer?: ReactNode
  /** Permite colapsar a riel de iconos en escritorio. */
  collapsible?: boolean
  /** Nombre accesible del landmark de navegación. */
  label?: string
  className?: string
}

const angleLeft = fontAwesomeToIcon(faAngleLeft)
const angleRight = fontAwesomeToIcon(faAngleRight)

/**
 * Navegación lateral.
 *
 * ─── Responsive: dos modos, un solo markup ───────────────────────────────────
 * Debajo de `lg` es un drawer off-canvas con overlay; de `lg` para arriba es
 * chrome persistente que puede colapsarse a riel de iconos. El estado viaja por
 * `data-open` / `data-collapsed`, y el CSS (`styles/sidebar.css`) decide qué
 * significa cada uno en cada breakpoint.
 *
 * ─── Accesibilidad ───────────────────────────────────────────────────────────
 *   · `<nav>` con nombre: sin él, un lector anuncia "navegación" y ya — inútil
 *     cuando hay más de un landmark de navegación en la página.
 *   · Las secciones son listas (`<ul>`/`<li>`), así que se anuncia "lista de N".
 *   · Escape cierra el drawer y devuelve el foco al botón de menú.
 *   · Al abrir, el foco entra al drawer; al cerrar, vuelve al disparador. Sin
 *     eso, quien navega por teclado queda al final del documento.
 *   · En riel el texto se oculta VISUALMENTE, no se quita: es el nombre
 *     accesible del enlace.
 */
export const LeftSidebar = forwardRef<HTMLElement, LeftSidebarProps>(function LeftSidebar(
  { sections, active, brand, footer, collapsible = true, label = 'Navegación principal', className = '' },
  ref,
) {
  const { opened, close, collapsed, toggleCollapsed } = useSidebar()
  const sidebarId = useId()
  const panelRef = useRef<HTMLElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  /** Escape cierra el drawer. No aplica en escritorio, donde no hay drawer. */
  useEffect(() => {
    if (!opened) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [opened, close])

  /** Al abrir, el foco entra al panel. */
  useEffect(() => {
    if (!opened) return
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus()
  }, [opened])

  const visibleSections = sections.filter((section) => section.buttons.length > 0)

  return (
    <>
      <nav
        ref={(node) => {
          ;(panelRef as React.MutableRefObject<HTMLElement | null>).current = node
          if (typeof ref === 'function') ref(node as HTMLElement)
          else if (ref) ref.current = node
        }}
        id={sidebarId}
        aria-label={label}
        data-open={opened}
        data-collapsed={collapsed}
        className={cx('consus-sidebar', className)}
      >
        <div className="flex items-center gap-2 p-3">
          <HamburgerButton
            ref={triggerRef}
            expanded={opened}
            controls={sidebarId}
            label={opened ? 'Cerrar menú' : 'Abrir menú'}
            onClick={close}
            className="lg:hidden"
          />
          {brand && <span className="consus-sidebar-brand-text min-w-0 truncate">{brand}</span>}
        </div>

        <div className="consus-scrollbar consus-scrollbar-discreet flex-1 overflow-y-auto px-2 pb-2">
          {visibleSections.map((section, index) => (
            <div key={section.title ?? `section-${index}`} className="mb-2">
              {section.title && (
                <p className="consus-sidebar-section-title m-0 px-3 py-1 text-xxs font-semibold tracking-wide uppercase opacity-70">
                  {section.title}
                </p>
              )}
              {/* Lista real: el lector anuncia cuántos items tiene la sección. */}
              <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
                {section.buttons.map((button) => (
                  <li key={button.id}>
                    <Link
                      to={button.to}
                      aria-current={button.id === active ? 'page' : undefined}
                      onClick={close}
                      className="consus-sidebar-link"
                    >
                      <Icon
                        icon={button.icon as IconInterface}
                        width={18}
                        height={18}
                        className="consus-sidebar-link-icon"
                      />
                      <span className="consus-sidebar-label min-w-0 truncate">{button.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {footer && <div className="border-t border-[var(--consus-nav-bg-hover)] p-3">{footer}</div>}

        {collapsible && (
          /*
           * Solo en escritorio: en mobile el sidebar es un drawer y el riel no
           * tiene sentido — se cierra entero.
           */
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-pressed={collapsed}
            aria-label={collapsed ? 'Expandir menú' : 'Colapsar menú'}
            className={cx(
              'relative hidden cursor-pointer items-center gap-2 border-t p-3 text-xs lg:flex',
              'border-[var(--consus-nav-bg-hover)] hover:bg-[var(--consus-nav-bg-hover)]',
              collapsed && 'justify-center',
            )}
          >
            <Icon
              icon={collapsed ? angleRight : angleLeft}
              width={16}
              height={16}
              className="consus-sidebar-link-icon"
            />
            <span className="consus-sidebar-label">Colapsar</span>
          </button>
        )}
      </nav>

      <div
        data-open={opened}
        onClick={close}
        aria-hidden="true"
        className="consus-sidebar-overlay"
      />
    </>
  )
})
