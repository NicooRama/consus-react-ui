import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'

import { Tabs, type TabItem } from './Tabs'

const ITEMS: TabItem[] = [
  { id: 'precios', label: 'Precios', badge: 8 },
  { id: 'historial', label: 'Historial' },
  { id: 'promos', label: 'Promos', badge: 3 },
]

const Controlled = ({ items = ITEMS }: { items?: TabItem[] }) => {
  const [value, setValue] = useState('precios')
  return (
    <Tabs items={items} value={value} onChange={setValue} label="Vistas del comparador">
      Contenido de {value}
    </Tabs>
  )
}

describe('Tabs', () => {
  it('la lista entera ocupa una sola parada de tabulación', () => {
    render(<Controlled />)
    // Es la invariante del patrón de foco móvil: solo la activa es tabulable,
    // así que Tab lleva al panel y no recorre las tres pestañas.
    expect(screen.getByRole('tab', { name: /precios/i })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('tab', { name: /historial/i })).toHaveAttribute('tabindex', '-1')
    expect(screen.getByRole('tab', { name: /promos/i })).toHaveAttribute('tabindex', '-1')
  })

  it('las flechas recorren y el foco sigue a la selección', async () => {
    render(<Controlled />)
    await userEvent.tab()
    expect(screen.getByRole('tab', { name: /precios/i })).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')
    const historial = screen.getByRole('tab', { name: /historial/i })
    expect(historial).toHaveAttribute('aria-selected', 'true')
    expect(historial).toHaveFocus()
  })

  it('la flecha izquierda desde la primera va a la última', async () => {
    render(<Controlled />)
    await userEvent.tab()
    await userEvent.keyboard('{ArrowLeft}')
    expect(screen.getByRole('tab', { name: /promos/i })).toHaveAttribute('aria-selected', 'true')
  })

  it('Home y End van a los extremos', async () => {
    render(<Controlled />)
    await userEvent.tab()
    await userEvent.keyboard('{End}')
    expect(screen.getByRole('tab', { name: /promos/i })).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{Home}')
    expect(screen.getByRole('tab', { name: /precios/i })).toHaveAttribute('aria-selected', 'true')
  })

  it('las deshabilitadas se saltean al navegar', async () => {
    render(
      <Controlled
        items={[
          { id: 'precios', label: 'Precios' },
          { id: 'historial', label: 'Historial', disabled: true },
          { id: 'promos', label: 'Promos' },
        ]}
      />,
    )
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    // Salta la deshabilitada en vez de quedarse trabada en ella.
    expect(screen.getByRole('tab', { name: /promos/i })).toHaveAttribute('aria-selected', 'true')
  })

  it('el panel queda cableado a la pestaña activa', () => {
    render(<Controlled />)
    const panel = screen.getByRole('tabpanel')
    const tab = screen.getByRole('tab', { name: /precios/i })
    expect(panel).toHaveAttribute('aria-labelledby', tab.id)
    expect(tab).toHaveAttribute('aria-controls', panel.id)
  })

  it('el contador forma parte del nombre de la pestaña', () => {
    render(<Controlled />)
    // Afuera del botón sería un número sin dueño para el lector.
    expect(screen.getByRole('tab', { name: 'Precios 8' })).toBeInTheDocument()
  })
})
