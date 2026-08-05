import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import { Sidebar } from './Sidebar'
import { SidebarProvider } from './SidebarContext'
import { icons } from '../icon/icons'

const sections = [{ buttons: [{ id: 'home', icon: icons.check, label: 'Inicio', to: '/' }] }]

/** Botones propios de la barra superior, para los casos que los miran. */
const topButtons = [
  { id: 'signIn', label: 'Acceder', to: '/sign-in', icon: icons.user, type: 'link' as const },
]

const renderSidebar = (
  ui?: React.ReactNode,
  props: Partial<React.ComponentProps<typeof Sidebar>> = {},
) =>
  render(
    <MemoryRouter>
      <SidebarProvider persistCollapsed={false}>
        <Sidebar sections={sections} {...props}>
          {ui}
        </Sidebar>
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
    const { container } = renderSidebar(undefined, { topButtons })

    /* La barra superior va en la columna de contenido, no suelta en la fila. */
    expect(
      container.querySelector('.consus-top-sidebar-container')?.closest('.consus-app-main'),
    ).not.toBeNull()
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument()
  })

  /**
   * Sin `topButtons` la barra superior SIGUE montada, porque es donde vive el
   * único control que abre el drawer: omitirla dejaba el menú inalcanzable en
   * mobile. En escritorio se esconde por CSS, no desmontándola.
   */
  it('keeps the top bar on mobile when there are no top buttons', () => {
    const { container } = renderSidebar()

    const bar = container.querySelector('.consus-top-sidebar-container')
    expect(bar).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toBeInTheDocument()

    /* Solo en escritorio sobra: ahí el sidebar es persistente. El `lg:hidden` va
       en el wrapper, que incluye el spacer. */
    expect(bar?.parentElement).toHaveClass('lg:hidden')

    /* Y queda vacía: los links de auth por default no se cuelan por el shell. */
    expect(screen.queryByRole('link', { name: 'Acceder' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Inicio' })).toBeInTheDocument()
  })

  /* Con botones propios la barra se ve en los dos modos. */
  it('shows the top bar at every width when there are top buttons', () => {
    const { container } = renderSidebar(undefined, { topButtons })

    expect(container.querySelector('.consus-top-sidebar-container')?.parentElement).not.toHaveClass(
      'lg:hidden',
    )
    expect(screen.getByRole('link', { name: 'Acceder' })).toBeInTheDocument()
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

  /**
   * `Sidebar` monta DOS botones de menú: el de la barra superior, que abre, y el
   * del drawer, que cierra. Los dos son `lg:hidden` y los dos leen `opened`, así
   * que con el drawer abierto se dibujaban las dos × a la vez — la de la barra
   * se veía a través del overlay, que es translúcido.
   *
   * jsdom no carga el CSS de la librería, así que no puede resolver la
   * visibilidad computada de `invisible`: lo que se verifica es que la clase
   * esté puesta exactamente cuando corresponde.
   */
  it('exposes exactly one menu control at a time', async () => {
    renderSidebar(undefined, { topButtons })

    const opener = screen.getByRole('button', { name: 'Abrir menú' })
    const closer = screen.getByRole('button', { name: 'Cerrar menú' })

    /* Cerrado manda el de la barra; el del drawer está fuera de pantalla. */
    expect(opener).not.toHaveClass('invisible')
    expect(closer).toHaveClass('invisible')

    await userEvent.click(opener)

    expect(screen.getByRole('navigation')).toHaveAttribute('data-open', 'true')
    expect(opener).toHaveClass('invisible')
    expect(closer).not.toHaveClass('invisible')
  })

  /**
   * El del drawer solo cierra, así que su nombre no puede depender del estado:
   * decía "Abrir menú" con el drawer cerrado, o sea lo contrario de lo que hace
   * — y chocaba con el nombre del botón de la barra superior.
   */
  it('gives each menu control a distinct, accurate name', () => {
    renderSidebar(undefined, { topButtons })

    /* `getByRole` tira si hay más de uno: antes ambos decían "Abrir menú". */
    expect(screen.getByRole('button', { name: 'Abrir menú' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toBeInTheDocument()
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
