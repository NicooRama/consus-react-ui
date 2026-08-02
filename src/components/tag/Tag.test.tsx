import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Tag } from './Tag'

describe('Tag', () => {
  /**
   * En v4 el Tag SIEMPRE era un `<button>`, así que un tag puramente informativo
   * entraba en el orden de tabulación y el lector lo anunciaba como accionable.
   */
  it('sin onClick ni onRemove no es un control', () => {
    render(<Tag>Categoría</Tag>)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByText('Categoría')).toBeInTheDocument()
  })

  it('con onClick es un botón con estado de selección', async () => {
    const onClick = vi.fn()
    render(
      <Tag onClick={onClick} selected>
        Filtro
      </Tag>,
    )
    const tag = screen.getByRole('button', { name: 'Filtro' })
    expect(tag).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(tag)
    expect(onClick).toHaveBeenCalledOnce()
  })

  /**
   * El armado de v4 anidaba controles. Un `<button>` dentro de otro es HTML
   * inválido y hace imposible distinguir "seleccionar" de "quitar" por teclado.
   */
  it('interactivo y removible usa dos botones hermanos, nunca anidados', () => {
    render(
      <Tag onClick={vi.fn()} onRemove={vi.fn()} removeLabel="Quitar filtro Categoría">
        Categoría
      </Tag>,
    )
    const buttons = screen.getAllByRole('button')
    expect(buttons).toHaveLength(2)
    buttons.forEach((b) => expect(b.querySelector('button')).toBeNull())
  })

  it('el botón de quitar tiene nombre accesible propio', async () => {
    const onRemove = vi.fn()
    render(
      <Tag onRemove={onRemove} removeLabel="Quitar filtro Categoría">
        Categoría
      </Tag>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Quitar filtro Categoría' }))
    expect(onRemove).toHaveBeenCalledOnce()
  })

  it('Delete y Backspace también quitan', async () => {
    const onRemove = vi.fn()
    render(
      <Tag onClick={vi.fn()} onRemove={onRemove} removeLabel="Quitar">
        Categoría
      </Tag>,
    )

    await userEvent.tab()
    await userEvent.keyboard('{Delete}')
    expect(onRemove).toHaveBeenCalledTimes(1)

    await userEvent.keyboard('{Backspace}')
    expect(onRemove).toHaveBeenCalledTimes(2)
  })

  it('quitar mueve el foco al tag siguiente en vez de perderlo en el body', async () => {
    const onRemove = vi.fn()
    render(
      <div>
        <Tag onClick={vi.fn()} onRemove={onRemove} removeLabel="Quitar A">
          A
        </Tag>
        <Tag onClick={vi.fn()}>B</Tag>
      </div>,
    )

    await userEvent.click(screen.getByRole('button', { name: 'Quitar A' }))
    expect(screen.getByRole('button', { name: 'B' })).toHaveFocus()
  })

  it('mapea el color legacy al intent equivalente', () => {
    render(
      <Tag intent="danger" onClick={vi.fn()}>
        Vencido
      </Tag>,
    )
    // El texto sale de un token de intent, nunca de `color: white` fijo — que en
    // v4 daba 1.2:1 sobre el `tag` gris claro por defecto.
    expect(screen.getByRole('button')).toHaveClass('text-danger-fg')
  })
})
