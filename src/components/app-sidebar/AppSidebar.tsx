import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
  type ReactNode,
} from 'react'
import { Link } from 'react-router-dom'
import { faAngleLeft, faChevronDown, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

import { useIsMobile } from '../../hooks/useIsMobile'
import { cx } from '../../utils/cx'
import { Icon } from '../icon/Icon'
import { fontAwesomeToIcon } from '../icon/icon.utils'
import { Input } from '../input/Input'
import { HamburgerButton } from '../sidebar/HamburgerButton'
import { useSidebar } from '../sidebar/SidebarContext'
import { Text } from '../text/Text'
import {
  DEFAULT_SIDEBAR_LABELS,
  type AppSidebarLabels,
  type SidebarAccount,
  type SidebarBrand,
  type SidebarNavSection,
} from './appSidebar.interfaces'
import { filterSections, findItem, findSectionOf, inheritColor } from './appSidebar.utils'
import { SidebarAccountPanel } from './SidebarAccountPanel'
import { SidebarNavLink } from './SidebarNavLink'

const angleLeftIcon = fontAwesomeToIcon(faAngleLeft)
const chevronDownIcon = fontAwesomeToIcon(faChevronDown)
const searchIcon = fontAwesomeToIcon(faMagnifyingGlass)

/** El drawer y el riel se apagan en el mismo punto. */
const DESKTOP_BREAKPOINT = 1024

export interface AppSidebarProps extends PropsWithChildren {
  sections: SidebarNavSection[]
  brand: SidebarBrand
  /** Id del item activo. Se comunica con `aria-current="page"`. */
  active?: string
  /**
   * Buscador del menú. Se apaga cuando el menú es corto: con seis entradas a la
   * vista, un campo de búsqueda arriba es una fila que no ayuda a nadie.
   */
  searchable?: boolean
  account?: SidebarAccount
  /** La sesión todavía no se resolvió: el pie muestra el esqueleto. */
  loadingAccount?: boolean
  signInTo?: string
  signOutTo?: string
  /** Reemplaza al panel de cuenta por completo. */
  footer?: ReactNode
  /** Debajo de este ancho el aside es un drawer y no hay riel. */
  desktopBreakpoint?: number
  labels?: AppSidebarLabels
  className?: string
}

/**
 * El shell de la app: navegación lateral + contenido.
 *
 * ─── Un solo árbol, dos modos ────────────────────────────────────────────────
 * En escritorio el aside es chrome permanente que puede colapsarse a riel de
 * iconos; abajo del breakpoint es un drawer con overlay que se abre desde la
 * barra superior.
 *
 * La rama la decide `useIsMobile` y no una media query porque el modo cambia QUÉ
 * se renderiza y no solo cómo se ve — el riel no existe en el drawer, y el drawer
 * no tiene botón de colapsar. Esconder con CSS lo que no corresponde deja los dos
 * juegos de controles en el árbol de accesibilidad, y entonces hay dos botones
 * "Abrir menú" y el lector no puede distinguirlos.
 *
 * ─── Por qué el contenido va adentro ─────────────────────────────────────────
 * En escritorio el aside es `sticky`, o sea que sigue en el flujo y ocupa la
 * línea entera: un hermano POSTERIOR caería debajo, fuera de la ventana. La fila
 * flex es lo que lo pone al lado.
 *
 * Se podría sacar el aside del flujo y compensar con `padding-inline-start` en el
 * contenido, pero ese offset hay que mantenerlo sincronizado a mano con el ancho
 * y con el estado de riel, y se rompe apenas alguien cambia `--consus-sidebar-w`.
 * Acá el ancho lo reparte el layout.
 *
 * ─── Anchos ──────────────────────────────────────────────────────────────────
 * `--consus-sidebar-w` (248px) y `--consus-sidebar-rail-w` (68px). Son tokens, así
 * que un consumidor los ajusta sin tocar la librería.
 */
export const AppSidebar = ({
  sections,
  brand,
  active,
  searchable = true,
  account,
  loadingAccount = false,
  signInTo,
  signOutTo,
  footer,
  desktopBreakpoint = DESKTOP_BREAKPOINT,
  labels,
  className = '',
  children,
}: AppSidebarProps) => {
  const { opened, open, close, collapsed, toggleCollapsed } = useSidebar()
  const isMobile = useIsMobile(desktopBreakpoint)
  const [query, setQuery] = useState('')
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({})
  const navId = useId()
  const navRef = useRef<HTMLElement>(null)

  const t = { ...DEFAULT_SIDEBAR_LABELS, ...labels }

  /** El riel solo existe en escritorio: el drawer siempre se abre completo. */
  const rail = collapsed && !isMobile
  const showSearch = searchable && !rail
  const searching = query.trim().length > 0

  const visibleSections = useMemo(() => filterSections(sections, query), [sections, query])
  const activeItem = findItem(sections, active)
  const activeSection = findSectionOf(sections, active)

  /* Escape cierra el drawer, y al abrirlo el foco entra: sin eso quien navega por
     teclado queda al final del documento, afuera de lo que acaba de abrir. */
  useEffect(() => {
    if (!opened) return

    navRef.current?.querySelector<HTMLElement>('a, button')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [opened, close])

  /* Al pasar a escritorio el drawer deja de verse, pero `opened` seguiría en true
     — y con él el bloqueo de scroll del body que puso el provider. */
  useEffect(() => {
    if (!isMobile && opened) close()
  }, [isMobile, opened, close])

  /* El buscador no se ve en riel; dejarlo escrito filtraría el menú sin que se
     entienda por qué faltan entradas. */
  useEffect(() => {
    if (!showSearch) setQuery('')
  }, [showSearch])

  const toggleSection = (id: string) =>
    setExpandedSections((current) => ({ ...current, [id]: !current[id] }))

  const closeOnNavigate = () => {
    if (isMobile) close()
  }

  const hasFooter = footer !== undefined || !!account || !!signInTo || loadingAccount

  return (
    <div data-testid="app-sidebar" className={cx('flex min-h-[100dvh]', className)}>
      <nav
        ref={navRef}
        id={navId}
        aria-label={t.nav}
        style={
          isMobile
            ? undefined
            : { width: `var(${rail ? '--consus-sidebar-rail-w' : '--consus-sidebar-w'})` }
        }
        /* Sin `relative` en la base: las dos ramas ya posicionan el aside
           (`fixed` / `sticky`), que es lo que le da contexto al botón de colapsar,
           y dos utilidades de `position` en la misma cadena se pisan por orden de
           la hoja y no por orden de escritura. */
        className={cx(
          'z-[var(--consus-z-header)] flex flex-col border-e border-line-muted bg-surface',
          isMobile
            ? cx(
                'fixed inset-y-0 start-0 w-[min(296px,85vw)] shadow-[var(--consus-shadow-3)]',
                'transition-transform duration-[var(--consus-dur-normal)] ease-[var(--consus-ease-standard)]',
                opened ? 'translate-x-0' : '-translate-x-full',
              )
            : 'sticky top-0 h-[100dvh] flex-none self-start transition-[width] duration-[var(--consus-dur-normal)] ease-[var(--consus-ease-standard)]',
        )}
      >
        <div
          className={cx(
            'flex flex-none items-center gap-sm border-b border-line-muted py-md',
            rail ? 'justify-center px-0' : 'px-md',
          )}
        >
          {isMobile && (
            <HamburgerButton
              expanded
              controls={navId}
              label={t.closeMenu}
              onClick={close}
              className="flex-none"
            />
          )}
          <Link
            to={brand.to}
            onClick={closeOnNavigate}
            className="flex min-w-0 items-center gap-sm text-fg no-underline"
          >
            {brand.logo}
            <span className={cx('truncate text-md font-bold', rail && 'sr-only')}>{brand.name}</span>
          </Link>
        </div>

        {/* El botón vive SOBRE el borde del aside y no adentro: en riel no queda
            ancho para una fila, y moverlo entre modos haría que el control cambie
            de lugar justo cuando se lo está usando. */}
        {!isMobile && (
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-pressed={collapsed}
            aria-label={collapsed ? t.expand : t.collapse}
            className="absolute top-[42px] -end-[11px] z-[var(--consus-z-raised)] flex size-[22px] cursor-pointer items-center justify-center rounded-full border border-line bg-surface p-0 text-fg-subtle shadow-[var(--consus-shadow-1)] hover:border-brand-line hover:text-brand-fg"
          >
            <Icon
              icon={angleLeftIcon}
              style={inheritColor}
              width={10}
              height={10}
              className={cx(
                'transition-transform duration-[var(--consus-dur-normal)]',
                collapsed && 'rotate-180',
              )}
            />
          </button>
        )}

        {showSearch && (
          <div className="flex-none px-md pt-sm">
            <Input
              value={query}
              onTextChange={setQuery}
              size="sm"
              type="text"
              placeholder={t.search}
              aria-label={t.search}
              leftIcon={<Icon icon={searchIcon} intent="neutral" width={14} height={14} />}
            />
          </div>
        )}

        <div className="consus-scrollbar consus-scrollbar-discreet flex flex-1 flex-col overflow-y-auto px-sm py-sm">
          {visibleSections.map((section, index) => {
            /* Buscando o en riel no hay dónde mostrar el título que explica el
               pliegue, así que el grupo se abre solo: si no, la búsqueda
               encontraría algo y no lo mostraría. */
            const isOpen =
              !section.collapsible || searching || rail || !!expandedSections[section.id]

            return (
              <div key={section.id} className="flex flex-col gap-xxs">
                {rail && index > 0 && (
                  <span aria-hidden="true" className="mx-sm my-xs h-px bg-line-muted" />
                )}

                {rail ? (
                  <span className="sr-only">{section.title}</span>
                ) : section.collapsible ? (
                  <button
                    type="button"
                    onClick={() => toggleSection(section.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-sm border-none bg-transparent px-sm pt-lg pb-xxs text-xxs font-bold tracking-wider text-fg-subtle uppercase hover:text-fg-muted"
                  >
                    <span>{section.title}</span>
                    <span className="flex items-center gap-xs">
                      <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-neutral-soft px-xs text-xxs font-bold tracking-normal text-fg-muted">
                        {section.items.length}
                      </span>
                      <Icon
                        icon={chevronDownIcon}
                        style={inheritColor}
                        width={9}
                        height={9}
                        className={cx(
                          'transition-transform duration-[var(--consus-dur-normal)]',
                          !isOpen && '-rotate-90',
                        )}
                      />
                    </span>
                  </button>
                ) : (
                  <p className="m-0 px-sm pt-sm pb-xxs text-xxs font-bold tracking-wider text-fg-subtle uppercase">
                    {section.title}
                  </p>
                )}

                {isOpen && (
                  /* Lista real: el lector anuncia cuántos items tiene la sección. */
                  <ul className="m-0 flex list-none flex-col gap-xxs p-0">
                    {section.items.map((item) => (
                      <li key={item.id}>
                        <SidebarNavLink
                          item={item}
                          active={item.id === active}
                          rail={rail}
                          onNavigate={closeOnNavigate}
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}

          {searching && visibleSections.length === 0 && (
            <Text size="xs" color="subtle" pretty className="px-sm py-md">
              {t.noResults(query.trim())}
            </Text>
          )}
        </div>

        {hasFooter && (
          <div
            className={cx(
              'flex-none border-t border-line-muted bg-surface-sunken p-sm',
              rail && 'px-xs',
            )}
          >
            {footer ?? (
              <SidebarAccountPanel
                account={account}
                loading={loadingAccount}
                rail={rail}
                signInTo={signInTo}
                signOutTo={signOutTo}
                onNavigate={closeOnNavigate}
                labels={labels}
              />
            )}
          </div>
        )}
      </nav>

      {isMobile && (
        <div
          aria-hidden="true"
          onClick={close}
          className={cx(
            'fixed inset-0 z-[calc(var(--consus-z-header)-1)] bg-overlay transition-opacity duration-[var(--consus-dur-normal)]',
            opened ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {isMobile && (
          /* La barra superior existe SOLO en mobile, y su razón de ser es el
             control que abre el drawer: sin ella el menú queda inalcanzable,
             porque el aside arranca fuera de pantalla. De paso dice dónde está
             uno, que en escritorio se ve en el propio menú. */
          <header className="sticky top-0 z-[var(--consus-z-sticky)] flex flex-none items-center gap-sm border-b border-line-muted bg-surface px-md py-sm">
            <HamburgerButton
              expanded={opened}
              controls={navId}
              label={t.openMenu}
              onClick={open}
              className={cx('flex-none', opened && 'invisible')}
            />
            <div className="flex min-w-0 flex-col">
              {activeSection && (
                <Text size="xxs" color="subtle">
                  {activeSection.title}
                </Text>
              )}
              <Text tag="span" size="md" weight="semiBold" leading="tight" truncate>
                {activeItem?.label ?? brand.name}
              </Text>
            </div>
          </header>
        )}
        {children}
      </div>
    </div>
  )
}
