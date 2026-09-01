import { forwardRef, type ComponentPropsWithoutRef } from 'react'

import { cx } from '../../utils/cx'
import { TopSidebar, type TopSidebarProps } from './TopSidebar/TopSidebar'
import { LeftSidebar, type LeftSidebarProps } from './LeftSidebar'

export interface SidebarProps
  extends
    TopSidebarProps,
    LeftSidebarProps,
    Omit<ComponentPropsWithoutRef<'div'>, keyof TopSidebarProps | keyof LeftSidebarProps> {}

/**
 * El shell de la app: navegación lateral + barra superior + contenido.
 *
 * ─── Por qué el contenido va adentro ─────────────────────────────────────────
 * En escritorio el sidebar es `position: sticky`, o sea que sigue en el flujo.
 * Un bloque en flujo ocupa una línea entera, así que cualquier hermano POSTERIOR
 * cae debajo — que es exactamente lo que pasaba: el componente armaba un `<div>`
 * común con la barra y el sidebar, y el `<Routes/>` de la app quedaba abajo de
 * todo, fuera de la ventana.
 *
 * La fila flex es lo que pone al contenido al lado y no abajo. Podría resolverse
 * sacando el sidebar del flujo y compensando con `padding-inline-start` en el
 * contenido, pero ese offset hay que mantenerlo sincronizado a mano con el ancho
 * y con el estado de riel — y se rompe en cuanto alguien cambia
 * `--consus-sidebar-w`. Acá el ancho lo reparte el layout.
 *
 * Debajo de `lg` el sidebar pasa a `fixed` (drawer) y sale del flujo solo: la
 * misma fila queda con un único item y el contenido toma el ancho completo, sin
 * media queries de este lado.
 */
/**
 * @deprecated Usar `AppSidebar`. Ver `docs/ds-2026/07-sidebar.md`.
 */
export const Sidebar = forwardRef<HTMLDivElement, SidebarProps>(function Sidebar(
  {
    sections,
    topButtons,
    active,
    isLoggedIn,
    signInText,
    signInLink,
    signUpLink,
    signUpText,
    logoutText,
    logoutLink,
    loading,
    brand,
    footer,
    collapsible,
    label,
    className = '',
    children,
    ...props
  },
  ref,
) {
  return (
    <div ref={ref} className={cx('consus-app-shell', className)} {...props}>
      {/*
       * `brand`, `footer`, `collapsible` y `label` son parte de `LeftSidebarProps`
       * pero nunca se reenviaban: caían en el `...props` del `<div>` y React las
       * escupía al DOM como atributos desconocidos. Se configuraban sin efecto y
       * sin error.
       */}
      <LeftSidebar
        sections={sections}
        active={active}
        brand={brand}
        footer={footer}
        collapsible={collapsible}
        label={label}
      />

      <div className="consus-app-main">
        {/*
         * La barra superior SIEMPRE se monta en mobile, tenga botones o no: el
         * control que ABRE el drawer vive en ella. Omitirla dejaba el menú
         * inalcanzable en pantallas chicas — el sidebar arranca fuera de
         * pantalla y no quedaba nada que lo abriera.
         *
         * En escritorio sí sobra cuando no hay botones: ahí el sidebar es chrome
         * persistente y no hay hamburguesa. `lg:hidden` va en el wrapper, que
         * incluye el spacer, así que el contenido tampoco reserva los 60px.
         *
         * `topButtons ?? []` y no `topButtons`: sin la lista, `TopSidebar` cae
         * en sus links de auth por default, y esos nunca aparecieron a través
         * del shell — la barra tiene que quedar vacía salvo la hamburguesa.
         */}
        <TopSidebar
          className={cx(!(topButtons && topButtons.length > 0) && 'lg:hidden')}
          isLoggedIn={isLoggedIn}
          topButtons={topButtons ?? []}
          signInLink={signInLink}
          signInText={signInText}
          signUpLink={signUpLink}
          signUpText={signUpText}
          logoutText={logoutText}
          logoutLink={logoutLink}
          loading={loading}
        />
        {children}
      </div>
    </div>
  )
})
