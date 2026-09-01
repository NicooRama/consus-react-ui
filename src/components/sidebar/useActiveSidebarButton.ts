import { useLocation } from 'react-router-dom'

/**
 * Lo mínimo que hace falta para resolver el activo.
 *
 * Estructural y no `SidebarButton`: así sirve igual para los items de
 * `AppSidebar` (`SidebarNavItem`, cuyo `icon` puede ser cualquier nodo) y para
 * los del sidebar viejo, sin que ninguno tenga que castear.
 */
export interface ActivatableNavItem {
  id: string
  to: string
}

/**
 * Cuál de los items del menú corresponde a la URL actual.
 *
 * ─── Gana el prefijo más largo ───────────────────────────────────────────────
 * Se ordena por longitud de `to` descendente antes de buscar: con `/stock` y
 * `/stock/editar` en el mismo menú, el primero es prefijo del segundo y sin
 * ordenar marca "Stock" estando en la pantalla de edición — depende de cuál
 * quedó antes en el array.
 *
 * Hasta v5.0 el orden se calculaba y no se usaba: el `find` corría sobre el
 * array original, así que el desempate nunca sucedía.
 */
export const useActiveSidebarButton = (items: ActivatableNavItem[]): string | undefined => {
  const { pathname } = useLocation()

  const byLongestPath = [...items].sort((a, b) => b.to.length - a.to.length)

  return byLongestPath.find((item) => pathname.startsWith(item.to))?.id
}
