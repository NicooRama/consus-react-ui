import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Radio } from './Radio'
import { RadioGroup } from './RadioGroup'

const Group = ({ onChange = vi.fn() }: { onChange?: (v: string) => void }) => (
  <RadioGroup label="Método de envío" name="shipping" value="normal" onChange={onChange}>
    <Radio value="normal">Estándar</Radio>
    <Radio value="express">Express</Radio>
    <Radio value="pickup">Retiro en sucursal</Radio>
  </RadioGroup>
)

describe('RadioGroup', () => {
  it('expone el grupo con su legend como nombre accesible', () => {
    render(<Group />)
    expect(screen.getByRole('group', { name: 'Método de envío' })).toBeInTheDocument()
  })

  it('anuncia cada opción como parte del conjunto (mismo name)', () => {
    render(<Group />)
    const radios = screen.getAllByRole('radio')
    expect(radios).toHaveLength(3)
    expect(radios.every((r) => r.getAttribute('name') === 'shipping')).toBe(true)
  })

  /**
   * El roving focus con flechas lo aporta el navegador cuando los inputs comparten
   * `name`. Es exactamente lo que se pierde al implementar radios con `<div>`s.
   */
  it('las flechas navegan entre opciones y seleccionan', async () => {
    const onChange = vi.fn()
    render(<Group onChange={onChange} />)

    await userEvent.tab()
    expect(screen.getByRole('radio', { name: 'Estándar' })).toHaveFocus()

    await userEvent.keyboard('{ArrowDown}')
    expect(onChange).toHaveBeenCalledWith('express')
  })

  it('el grupo deshabilitado deshabilita a todas las opciones', () => {
    render(
      <RadioGroup label="Envío" disabled>
        <Radio value="a">A</Radio>
        <Radio value="b">B</Radio>
      </RadioGroup>,
    )
    screen.getAllByRole('radio').forEach((r) => expect(r).toBeDisabled())
  })

  it('hideLabel mantiene el legend en el árbol de accesibilidad', () => {
    render(
      <RadioGroup label="Envío" hideLabel>
        <Radio value="a">A</Radio>
      </RadioGroup>,
    )
    expect(screen.getByRole('group', { name: 'Envío' })).toBeInTheDocument()
  })

  it('asocia el error del grupo por aria-describedby', () => {
    render(
      <RadioGroup label="Envío" errorText="Elegí una opción">
        <Radio value="a">A</Radio>
      </RadioGroup>,
    )
    expect(screen.getByRole('group')).toHaveAccessibleDescription('Elegí una opción')
  })
})
