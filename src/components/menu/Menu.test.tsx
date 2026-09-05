import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Menu, type MenuItem } from './Menu'

const setup = (items: MenuItem[]) => {
  render(
    <Menu
      label="Acciones de la canasta"
      items={items}
      trigger={(props) => (
        <button type="button" {...props}>
          Acciones
        </button>
      )}
    />,
  )
}

const BASE: MenuItem[] = [
  { id: 'ver', label: 'Ver comparación', onSelect: vi.fn() },
  { id: 'dup', label: 'Duplicar canasta', onSelect: vi.fn() },
]

describe('Menu', () => {
  it('el disparador declara la relación con el menú', async () => {
    setup(BASE)
    const trigger = screen.getByRole('button', { name: 'Acciones' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('menu', { name: 'Acciones de la canasta' })).toBeInTheDocument()
  })

  it('Escape cierra y devuelve el foco al disparador', async () => {
    setup(BASE)
    const trigger = screen.getByRole('button', { name: 'Acciones' })
    await userEvent.click(trigger)
    await userEvent.keyboard('{Escape}')

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    // Sin esto el foco vuelve al `<body>` y hay que recorrer la página entera
    // para volver a donde estaba.
    expect(trigger).toHaveFocus()
  })

  it('la acción destructiva se empuja al final aunque venga primera', async () => {
    setup([
      { id: 'del', label: 'Eliminar canasta', onSelect: vi.fn(), destructive: true },
      { id: 'ver', label: 'Ver comparación', onSelect: vi.fn() },
    ])
    await userEvent.click(screen.getByRole('button', { name: 'Acciones' }))

    const items = screen.getAllByRole('menuitem').map((node) => node.textContent)
    expect(items).toEqual(['Ver comparación', 'Eliminar canasta'])
    expect(screen.getByRole('separator')).toBeInTheDocument()
  })

  it('las flechas mueven el descendiente activo sin mover el foco', async () => {
    setup(BASE)
    await userEvent.click(screen.getByRole('button', { name: 'Acciones' }))
    const menu = screen.getByRole('menu')
    const [first, second] = screen.getAllByRole('menuitem')

    expect(menu).toHaveAttribute('aria-activedescendant', first?.id)
    await userEvent.keyboard('{ArrowDown}')
    expect(menu).toHaveAttribute('aria-activedescendant', second?.id)
    // El foco real se queda en el contenedor: moverlo ítem por ítem hace que
    // varios lectores relean el menú entero en cada flecha.
    expect(menu).toHaveFocus()
  })

  it('Enter ejecuta el ítem activo y cierra', async () => {
    const onSelect = vi.fn()
    setup([{ id: 'ver', label: 'Ver comparación', onSelect }])
    await userEvent.click(screen.getByRole('button', { name: 'Acciones' }))
    await userEvent.keyboard('{Enter}')

    expect(onSelect).toHaveBeenCalledOnce()
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('los deshabilitados se saltean pero siguen en el árbol', async () => {
    setup([
      { id: 'a', label: 'Uno', onSelect: vi.fn() },
      { id: 'b', label: 'Dos', onSelect: vi.fn(), disabled: true },
      { id: 'c', label: 'Tres', onSelect: vi.fn() },
    ])
    await userEvent.click(screen.getByRole('button', { name: 'Acciones' }))

    // Sacarlos escondería que la acción existe.
    expect(screen.getByRole('menuitem', { name: 'Dos' })).toBeDisabled()

    await userEvent.keyboard('{ArrowDown}')
    const menu = screen.getByRole('menu')
    expect(menu).toHaveAttribute('aria-activedescendant', screen.getByRole('menuitem', { name: 'Tres' }).id)
  })
})
