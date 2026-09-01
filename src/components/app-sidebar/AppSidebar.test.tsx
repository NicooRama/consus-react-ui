import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import { SidebarProvider } from '../sidebar/SidebarContext'
import { AppSidebar, type AppSidebarProps } from './AppSidebar'
import type { SidebarNavSection } from './appSidebar.interfaces'

const icon = { viewBox: '0 0 512 512', path: '' }

const sections: SidebarNavSection[] = [
  {
    id: 'explore',
    title: 'Explorar',
    items: [
      { id: 'discounts', to: '/descuentos', label: 'Descuentos', icon },
      { id: 'stock', to: '/stock', label: 'Stock', icon, badge: '5' },
    ],
  },
  {
    id: 'backoffice',
    title: 'Backoffice',
    collapsible: true,
    items: [{ id: 'units', to: '/backoffice/unidades', label: 'Unidades', icon }],
  },
]

const renderSidebar = (props: Partial<AppSidebarProps> = {}) =>
  render(
    <MemoryRouter>
      <SidebarProvider>
        <AppSidebar
          sections={sections}
          brand={{ name: 'Consus', logo: <span />, to: '/' }}
          active="discounts"
          signInTo="/ingresar"
          signOutTo="/salir"
          {...props}
        >
          <p>Contenido</p>
        </AppSidebar>
      </SidebarProvider>
    </MemoryRouter>,
  )

/* El provider guarda el estado de colapso en localStorage: sin limpiarlo, el riel
   de un test arranca abierto en el siguiente. */
beforeEach(() => localStorage.clear())

describe('AppSidebar', () => {
  it('marca la pantalla en la que estoy', () => {
    renderSidebar()

    expect(screen.getByRole('link', { name: 'Descuentos' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    // El contador entra en el nombre accesible, con separador explícito.
    expect(screen.getByRole('link', { name: 'Stock, 5' })).not.toHaveAttribute('aria-current')
  })

  /* Un backoffice son siete pantallas de mantenimiento: abiertas empujan fuera de
     la vista a lo que se usa todos los días. */
  it('deja las secciones plegables cerradas hasta que se las abre', async () => {
    renderSidebar()

    expect(screen.queryByRole('link', { name: 'Unidades' })).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Backoffice/ }))

    expect(screen.getByRole('link', { name: 'Unidades' })).toBeInTheDocument()
  })

  it('el buscador filtra el menú y abre los grupos plegados', async () => {
    renderSidebar()

    await userEvent.type(screen.getByLabelText('Buscar en el menú'), 'unidades')

    expect(screen.getByRole('link', { name: 'Unidades' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Descuentos' })).not.toBeInTheDocument()
  })

  it('la búsqueda ignora acentos', async () => {
    renderSidebar({
      sections: [
        { id: 'a', title: 'A', items: [{ id: 'orders', to: '/o', label: 'Órdenes', icon }] },
      ],
    })

    await userEvent.type(screen.getByLabelText('Buscar en el menú'), 'ordenes')

    expect(screen.getByRole('link', { name: 'Órdenes' })).toBeInTheDocument()
  })

  it('avisa cuando la búsqueda no encuentra nada', async () => {
    renderSidebar()

    await userEvent.type(screen.getByLabelText('Buscar en el menú'), 'zzz')

    expect(screen.getByText(/Sin resultados para/)).toBeInTheDocument()
  })

  /* En riel no hay dónde escribir, así que la búsqueda se descarta: dejarla puesta
     filtraría el menú sin que se entienda por qué faltan entradas. */
  it('al colapsar a riel se lleva el buscador y su filtro', async () => {
    renderSidebar()

    await userEvent.type(screen.getByLabelText('Buscar en el menú'), 'stock')
    await userEvent.click(screen.getByRole('button', { name: 'Colapsar menú' }))

    expect(screen.queryByLabelText('Buscar en el menú')).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Descuentos' })).toBeInTheDocument()
  })

  /* El nombre es el nombre accesible del enlace: un `<a>` con solo un icono
     decorativo se anuncia como "enlace" a secas. */
  it('en riel el nombre se oculta a la vista pero sigue en el DOM', async () => {
    renderSidebar()

    await userEvent.click(screen.getByRole('button', { name: 'Colapsar menú' }))

    expect(screen.getByRole('link', { name: 'Descuentos' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Expandir menú' })).toBeInTheDocument()
  })

  it('sin sesión el pie invita a entrar', () => {
    renderSidebar()

    expect(screen.getByRole('link', { name: /Acceder/ })).toHaveAttribute('href', '/ingresar')
  })

  it('con sesión el pie muestra la cuenta y la salida', () => {
    renderSidebar({ account: { name: 'Martín Gómez', email: 'martin@consus.app' } })

    expect(screen.getByText('Martín Gómez')).toBeInTheDocument()
    expect(screen.getByText('martin@consus.app')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Salir' })).toHaveAttribute('href', '/salir')
  })

  it('sin auth ni footer no monta el pie', () => {
    renderSidebar({ signInTo: undefined, signOutTo: undefined })

    expect(screen.queryByRole('link', { name: /Acceder/ })).not.toBeInTheDocument()
  })

  it('el footer propio reemplaza al panel de cuenta', () => {
    renderSidebar({ footer: <span>Versión 1.2.3</span> })

    expect(screen.getByText('Versión 1.2.3')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Acceder/ })).not.toBeInTheDocument()
  })

  it('searchable=false saca el buscador', () => {
    renderSidebar({ searchable: false })

    expect(screen.queryByLabelText('Buscar en el menú')).not.toBeInTheDocument()
  })

  it('los textos se pueden traducir', () => {
    renderSidebar({ labels: { nav: 'Main navigation', search: 'Search the menu' } })

    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(screen.getByLabelText('Search the menu')).toBeInTheDocument()
  })

  it('renderiza el contenido al lado de la navegación', () => {
    renderSidebar()

    expect(screen.getByText('Contenido')).toBeInTheDocument()
  })
})
