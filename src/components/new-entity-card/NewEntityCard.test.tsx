import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import { NewEntityCard } from './NewEntityCard'

const renderInRouter = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>)

describe('NewEntityCard', () => {
  /* En v5.0 el único punto accionable era el `PlusButton` de adentro: clickear la
     tarjeta no hacía nada, y en una grilla de tarjetas que sí son clickeables eso
     se aprende a los tropezones. */
  it('con `to` el elemento entero es el enlace', () => {
    renderInRouter(<NewEntityCard title="Crear lista" to="/listas/nueva" />)

    expect(screen.getByRole('link', { name: 'Crear lista' })).toHaveAttribute(
      'href',
      '/listas/nueva',
    )
  })

  it('con `onClick` es un botón, no un div clickeable', async () => {
    const onClick = vi.fn()
    render(<NewEntityCard title="Crear lista" onClick={onClick} />)

    const card = screen.getByRole('button', { name: 'Crear lista' })
    expect(card).toHaveAttribute('type', 'button')

    await userEvent.click(card)
    expect(onClick).toHaveBeenCalledOnce()
  })

  /* Sin separador explícito el nombre depende de si el motor inserta un espacio
     entre dos nodos inline: Chrome sí, jsdom no, y sale todo pegado. */
  it('el nombre accesible junta título y descripción con separador', () => {
    renderInRouter(
      <NewEntityCard
        title="Crear lista de productos"
        description="Elegí productos y compará precios"
        to="/nueva"
      />,
    )

    expect(
      screen.getByRole('link', { name: 'Crear lista de productos. Elegí productos y compará precios' }),
    ).toBeInTheDocument()
  })

  it('sin descripción no inventa un aria-label', () => {
    renderInRouter(<NewEntityCard title="Crear lista" to="/nueva" />)

    expect(screen.getByRole('link')).not.toHaveAttribute('aria-label')
  })

  /* La API de v5.0 era `description` + `onClick`, sin título. */
  it('acepta la forma vieja: sin title, la descripción es el título', () => {
    render(<NewEntityCard description="Agregar una unidad" onClick={() => {}} />)

    expect(screen.getByRole('button', { name: 'Agregar una unidad' })).toBeInTheDocument()
  })

  it('el icono es decorativo: no entra en el nombre', () => {
    renderInRouter(<NewEntityCard title="Crear" icon={<span>★</span>} to="/nueva" />)

    expect(screen.getByRole('link', { name: 'Crear' })).toBeInTheDocument()
  })

  it('en fila no reserva el alto de una baldosa de grilla', () => {
    const { rerender } = renderInRouter(<NewEntityCard title="Crear" to="/nueva" />)
    expect(screen.getByRole('link')).toHaveClass('min-h-[var(--consus-new-entity-min-h)]')

    rerender(
      <MemoryRouter>
        <NewEntityCard title="Crear" to="/nueva" layout="row" />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link')).not.toHaveClass('min-h-[var(--consus-new-entity-min-h)]')
  })
})
