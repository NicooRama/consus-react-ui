import { isValidElement, type CSSProperties, type ReactNode } from 'react'

import { Icon } from '../icon/Icon'
import type { IconInterface } from '../icon/icons'
import type { SidebarNavItem, SidebarNavSection } from './appSidebar.interfaces'

/** Sin acentos ni mayúsculas: "ordenes" tiene que encontrar "Órdenes". */
const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

/**
 * Deja solo lo que coincide con la búsqueda del menú.
 *
 * Las secciones que se quedan sin items desaparecen: un título suelto sobre nada
 * se lee como un grupo vacío y no como un grupo que no coincide.
 */
export const filterSections = (
  sections: SidebarNavSection[],
  query: string,
): SidebarNavSection[] => {
  const term = normalize(query.trim())

  if (!term) return sections

  return sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => normalize(item.label).includes(term)),
    }))
    .filter((section) => section.items.length > 0)
}

export const findItem = (
  sections: SidebarNavSection[],
  id?: string,
): SidebarNavItem | undefined =>
  id ? sections.flatMap((section) => section.items).find((item) => item.id === id) : undefined

export const findSectionOf = (
  sections: SidebarNavSection[],
  id?: string,
): SidebarNavSection | undefined =>
  id ? sections.find((section) => section.items.some((item) => item.id === id)) : undefined

/**
 * Iniciales para el avatar cuando la cuenta no trae foto.
 *
 * La parte de dominio del mail se descarta antes de partir en palabras: los
 * proveedores de identidad devuelven el mail como `name` cuando el alta fue por
 * usuario y contraseña, y sin esto "martin@gmail.com" daría "MG" — las iniciales
 * de Gmail.
 */
export const getInitials = (name: string): string => {
  const words = (name.split('@')[0] ?? '')
    .trim()
    .split(/[\s._-]+/)
    .filter(Boolean)

  if (words.length === 0) return '?'

  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

/**
 * `Icon` pinta con `intent="brand"` por defecto, y lo hace con una clase — así
 * que un icono dentro de una fila gris salía igual con el color de marca. Esto lo
 * devuelve a heredar el color de su contenedor, y va inline porque es lo único
 * que gana sin depender del orden en que las clases caigan en la hoja.
 */
export const inheritColor: CSSProperties = { color: 'inherit' }

const isIconInterface = (icon: unknown): icon is IconInterface =>
  typeof icon === 'object' && icon !== null && 'path' in icon && 'viewBox' in icon

/**
 * Renderiza el icono de un item, venga como definición del sistema o como nodo.
 *
 * Aceptar las dos formas es lo que hace portable al sidebar: un proyecto con su
 * propio juego de iconos pasa sus elementos y no tiene que convertirlos.
 */
export const renderNavIcon = (icon: SidebarNavItem['icon'], size = 16): ReactNode => {
  if (isIconInterface(icon)) {
    return <Icon icon={icon} width={size} height={size} style={inheritColor} className="flex-none" />
  }
  if (isValidElement(icon)) return icon
  return null
}
