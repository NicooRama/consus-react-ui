import { describe, expect, it } from 'vitest'

import type { SidebarNavSection } from './appSidebar.interfaces'
import { filterSections, findItem, findSectionOf, getInitials } from './appSidebar.utils'

const icon = { viewBox: '0 0 512 512', path: '' }

const sections: SidebarNavSection[] = [
  {
    id: 'explore',
    title: 'Explorar',
    items: [
      { id: 'orders', to: '/ordenes', label: 'Órdenes', icon },
      { id: 'stock', to: '/stock', label: 'Stock', icon },
    ],
  },
  {
    id: 'backoffice',
    title: 'Backoffice',
    collapsible: true,
    items: [{ id: 'units', to: '/backoffice/unidades', label: 'Unidades', icon }],
  },
]

describe('filterSections', () => {
  it('sin búsqueda devuelve el menú entero', () => {
    expect(filterSections(sections, '   ')).toBe(sections)
  })

  /* Nadie escribe la tilde en un buscador de menú. */
  it('encuentra sin importar acentos ni mayúsculas', () => {
    const result = filterSections(sections, 'ORDENES')

    expect(result).toHaveLength(1)
    expect(result[0]?.items.map((item) => item.id)).toEqual(['orders'])
  })

  it('busca dentro de la palabra, no solo al principio', () => {
    expect(filterSections(sections, 'dades')[0]?.items.map((item) => item.id)).toEqual(['units'])
  })

  /* Un título solo se leería como un grupo vacío y no como uno que no coincide. */
  it('descarta las secciones que se quedan sin items', () => {
    expect(filterSections(sections, 'stock').map((section) => section.id)).toEqual(['explore'])
  })

  it('devuelve nada cuando no coincide con ninguna entrada', () => {
    expect(filterSections(sections, 'zzz')).toEqual([])
  })
})

describe('findItem / findSectionOf', () => {
  it('ubican el item activo y el grupo al que pertenece', () => {
    expect(findItem(sections, 'units')?.label).toBe('Unidades')
    expect(findSectionOf(sections, 'units')?.title).toBe('Backoffice')
  })

  it('sin id activo no hay nada que ubicar', () => {
    expect(findItem(sections, undefined)).toBeUndefined()
    expect(findSectionOf(sections, undefined)).toBeUndefined()
  })
})

describe('getInitials', () => {
  it('toma la primera letra de las dos primeras palabras', () => {
    expect(getInitials('Martín Gómez Pérez')).toBe('MG')
  })

  /* Los proveedores de identidad mandan el mail como nombre cuando el alta fue con
     usuario y contraseña: "MA" de "martin.acosta" dice algo, "MG" de "@gmail" no. */
  it('descarta el dominio cuando el nombre es un mail', () => {
    expect(getInitials('martin.acosta@gmail.com')).toBe('MA')
  })

  it('no se rompe con un nombre vacío', () => {
    expect(getInitials('   ')).toBe('?')
  })
})
