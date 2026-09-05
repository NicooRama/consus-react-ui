/*
 * Lo que sobrevive de `sidebar/` después de la migración a `AppSidebar`.
 *
 * `Sidebar`, `LeftSidebar` y `TopSidebar` se borraron: eran los tres únicos
 * componentes del repo con `@deprecated` a nivel de archivo y `AppSidebar` los
 * reemplaza por completo. Lo de acá NO es legacy — `AppSidebar` lo importa.
 */
export { SidebarProvider, useSidebar } from './SidebarContext'
export { HamburgerButton, type HamburgerButtonProps } from './HamburgerButton'
export { useActiveSidebarButton } from './useActiveSidebarButton'
export type { SidebarButton, SidebarButtonType } from './sidebar.interfaces'
