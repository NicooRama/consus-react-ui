import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Select } from './Select'

const ITEMS = ['Buenos Aires', 'Córdoba', 'Mendoza', 'Salta']

const Controlado = ({ onChange = vi.fn() }: { onChange?: (v: string) => void }) => {
  const [selected, setSelected] = useState<string | null>(null)
  return (
    <Select
      aria-label="Provincia"
      items={ITEMS}
      selected={selected}
      placeholder="Elegí una provincia"
      onChange={(v) => {
        setSelected(v)
        onChange(v)
      }}
    />
  )
}

describe('Select', () => {
  /** v4 renderizaba botones sueltos: el lector lo anunciaba como un botón común. */
  it('se expone como combobox con su estado de apertura', async () => {
    render(<Controlado />)
    const trigger = screen.getByRole('combobox', { name: 'Provincia' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(4)
  })

  it('marca cuál es la opción seleccionada', async () => {
    render(<Controlado />)
    await userEvent.click(screen.getByRole('combobox'))
    await userEvent.click(screen.getByRole('option', { name: 'Mendoza' }))

    await userEvent.click(screen.getByRole('combobox'))
    expect(screen.getByRole('option', { name: 'Mendoza' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('option', { name: 'Salta' })).toHaveAttribute('aria-selected', 'false')
  })

  /**
   * El foco nunca sale del trigger: la opción resaltada se comunica con
   * `aria-activedescendant`. v4 movía el foco real dentro de la lista.
   */
  it('navega con flechas sin sacar el foco del trigger', async () => {
    render(<Controlado />)
    const trigger = screen.getByRole('combobox')

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    expect(trigger).toHaveFocus()

    await userEvent.keyboard('{ArrowDown}')
    const active = trigger.getAttribute('aria-activedescendant')
    expect(screen.getByRole('option', { name: 'Córdoba' })).toHaveAttribute('id', active)
  })

  it('Enter selecciona la opción resaltada', async () => {
    const onChange = vi.fn()
    render(<Controlado onChange={onChange} />)

    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}')

    expect(onChange).toHaveBeenCalledWith('Córdoba')
  })

  it('Escape cierra y devuelve el foco al trigger', async () => {
    render(<Controlado />)
    const trigger = screen.getByRole('combobox')

    await userEvent.click(trigger)
    await userEvent.keyboard('{Escape}')

    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('Home y End saltan a los extremos', async () => {
    render(<Controlado />)
    const trigger = screen.getByRole('combobox')

    await userEvent.click(trigger)
    await userEvent.keyboard('{End}')
    expect(screen.getByRole('option', { name: 'Salta' })).toHaveAttribute(
      'id',
      trigger.getAttribute('aria-activedescendant'),
    )

    await userEvent.keyboard('{Home}')
    expect(screen.getByRole('option', { name: 'Buenos Aires' })).toHaveAttribute(
      'id',
      trigger.getAttribute('aria-activedescendant'),
    )
  })

  it('la búsqueda por letra salta a la opción que empieza con esa inicial', async () => {
    render(<Controlado />)
    const trigger = screen.getByRole('combobox')

    await userEvent.click(trigger)
    await userEvent.keyboard('m')

    expect(screen.getByRole('option', { name: 'Mendoza' })).toHaveAttribute(
      'id',
      trigger.getAttribute('aria-activedescendant'),
    )
  })

  it('un click afuera cierra la lista', async () => {
    render(
      <div>
        <Controlado />
        <button type="button">Afuera</button>
      </div>,
    )

    await userEvent.click(screen.getByRole('combobox'))
    expect(screen.getByRole('listbox')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Afuera' }))
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  /**
   * v4 tenía `useState(selected)` + `useEffect`: si el padre rechazaba el cambio,
   * el estado interno igual avanzaba y la UI mostraba algo distinto del padre.
   */
  it('el padre manda: si rechaza el cambio, la UI no avanza', async () => {
    const onChange = vi.fn()
    render(
      <Select aria-label="Provincia" items={ITEMS} selected={null} placeholder="Elegí" onChange={onChange} />,
    )

    await userEvent.click(screen.getByRole('combobox'))
    await userEvent.click(screen.getByRole('option', { name: 'Salta' }))

    expect(onChange).toHaveBeenCalledWith('Salta')
    expect(screen.getByRole('combobox')).toHaveTextContent('Elegí')
  })

  it('deshabilitado no abre', async () => {
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    render(<Select aria-label="Provincia" items={ITEMS} selected={null} disabled onChange={vi.fn()} />)

    await user.click(screen.getByRole('combobox'))
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})
