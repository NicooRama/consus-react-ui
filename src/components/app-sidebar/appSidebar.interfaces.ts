import type { ReactNode } from 'react'

import type { IconInterface } from '../icon/icons'

export interface SidebarNavItem {
  id: string
  to: string
  label: string
  /**
   * Un icono del sistema (`icons.user`, `fontAwesomeToIcon(faHouse)`) o
   * cualquier nodo. Aceptar las dos formas es lo que permite usar este sidebar
   * en un proyecto con su propio juego de iconos sin adaptar nada.
   */
  icon: IconInterface | ReactNode
  /** Contador al final de la fila. En riel se reduce a un punto. */
  badge?: string
  /**
   * Cómo se lee el contador en voz alta.
   *
   * "5" solo no dice nada — 5 qué. Sin esto el lector anuncia el enlace como
   * "Stock 5"; con `badgeLabel="5 productos por reponer"` dice algo que se
   * entiende sin ver la pantalla.
   */
  badgeLabel?: string
}

export interface SidebarNavSection {
  id: string
  title: string
  items: SidebarNavItem[]
  /**
   * La sección se puede plegar y arranca cerrada. Es para los grupos largos que
   * no se visitan todos los días —un backoffice— para que no empujen fuera de la
   * vista a lo que sí se usa.
   */
  collapsible?: boolean
}

export interface SidebarBrand {
  name: string
  logo?: ReactNode
  to: string
}

export interface SidebarAccount {
  name: string
  email?: string
  picture?: string
}

/**
 * Los textos visibles y los nombres accesibles.
 *
 * Van por prop y no hardcodeados porque son la única parte del componente que no
 * puede ser universal: un sidebar sirve igual en cualquier idioma, sus etiquetas
 * no. Los defaults están en español, que es el idioma de la librería.
 */
export interface AppSidebarLabels {
  /** Nombre accesible del landmark de navegación. */
  nav?: string
  openMenu?: string
  closeMenu?: string
  collapse?: string
  expand?: string
  search?: string
  /** Qué decir cuando la búsqueda del menú no encuentra nada. */
  noResults?: (query: string) => string
  signIn?: string
  signOut?: string
}

export const DEFAULT_SIDEBAR_LABELS: Required<AppSidebarLabels> = {
  nav: 'Navegación principal',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',
  collapse: 'Colapsar menú',
  expand: 'Expandir menú',
  search: 'Buscar en el menú',
  noResults: (query) => `Sin resultados para “${query}”.`,
  signIn: 'Acceder',
  signOut: 'Salir',
}
