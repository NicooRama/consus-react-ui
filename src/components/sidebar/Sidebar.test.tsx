import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import { Sidebar } from './Sidebar'
import { SidebarProvider } from './SidebarContext'
import { icons } from '../icon/icons'

const sections = [{ buttons: [{ id: 'home', icon: icons.check, label: 'Inicio', to: '/' }] }]

const renderSidebar = (ui?: React.ReactNode) =>
  render(
    <MemoryRouter>
      <SidebarProvider persistCollapsed={false}>
        <Sidebar sections={sections}>{ui}</Sidebar>
      </SidebarProvider>
    </MemoryRouter>,
  )

describe('Sidebar', () => {
  /**
   * La regresión que motivó el shell: el contenido de la app quedaba como
   * hermano POSTERIOR del sidebar dentro de un `<div>` común. En escritorio el
   * sidebar es `sticky` — sigue en el flujo — así que ocupaba una línea entera y
   * empujaba la página entera abajo del viewport.
   *
   * jsdom no calcula layout, así que lo que se verifica es el contrato que el
   * CSS necesita: dos columnas hermanas dentro de la fila, con el contenido del
   * lado del contenido.
   */
  it('renders content beside the nav, inside the shell row', () => {
    const { container } = renderSidebar(<p>Contenido</p>)

    const shell = container.querySelector('.consus-app-shell')
    const main = container.querySelector('.consus-app-main')

    expect(shell).toBeInTheDocument()
    expect(main?.parentElement).toBe(shell)
    expect(main).toContainElement(screen.getByText('Contenido'))
    /* El nav es hermano de la columna de contenido, no un bloque previo. */
    expect(screen.getByRole('navigation').parentElement).toBe(shell)
  })

  /* Una app que todavía no movió su contenido adentro tiene que seguir montando. */
  it('keeps working without children', () => {
    const { container } = renderSidebar()

    /* La columna de contenido existe igual: la barra superior vive ahí. */
    expect(
      container.querySelector('.consus-top-sidebar-container')?.closest('.consus-app-main'),
    ).not.toBeNull()
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument()
  })

  /**
   * Estas cuatro caían en el `...props` del `<div>` y React las escupía al DOM
   * como atributos desconocidos: se configuraban sin efecto y sin error.
   */
  it('forwards the LeftSidebar props instead of leaking them to the DOM', () => {
    render(
      <MemoryRouter>
        <SidebarProvider persistCollapsed={false}>
          <Sidebar
            sections={sections}
            brand={<span>Mi marca</span>}
            footer={<span>v1.0.0</span>}
            label="Menú lateral"
            collapsible={false}
          />
        </SidebarProvider>
      </MemoryRouter>,
    )

    expect(screen.getByRole('navigation', { name: 'Menú lateral' })).toBeInTheDocument()
    expect(screen.getByText('Mi marca')).toBeInTheDocument()
    expect(screen.getByText('v1.0.0')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /colapsar/i })).not.toBeInTheDocument()
  })

  it('merges className onto the shell', () => {
    const { container } = render(
      <MemoryRouter>
        <SidebarProvider persistCollapsed={false}>
          <Sidebar sections={sections} className="mi-clase" />
        </SidebarProvider>
      </MemoryRouter>,
    )

    expect(container.firstElementChild).toHaveClass('consus-app-shell', 'mi-clase')
  })
})
