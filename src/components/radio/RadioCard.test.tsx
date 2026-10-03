import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'

import { RadioGroup } from './RadioGroup'
import { RadioCard } from './RadioCard'

const Replacement = () => {
  const [value, setValue] = useState('none')
  return (
    <RadioGroup label="Si falta un producto" hideLabel value={value} onChange={setValue} minItemWidth={190}>
      <RadioCard value="contact" title="Contactarme" description="Te llaman para acordar." />
      <RadioCard value="none" title="No reemplazar" description="No se envía ni se cobra." />
      <RadioCard value="shop" title="Criterio de la tienda" disabled />
    </RadioGroup>
  )
}

describe('RadioCard', () => {
  it('es un radio nativo del grupo, nombrado por su título y su descripción', () => {
    render(<Replacement />)
    expect(screen.getByRole('group', { name: 'Si falta un producto' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /No reemplazar/ })).toBeChecked()
    expect(screen.getByRole('radio', { name: /Contactarme.*Te llaman/ })).not.toBeChecked()
  })

  it('elige con un click en cualquier parte de la tarjeta', () => {
    render(<Replacement />)
    fireEvent.click(screen.getByText('Te llaman para acordar.'))
    expect(screen.getByRole('radio', { name: /Contactarme/ })).toBeChecked()
  })

  it('una opción deshabilitada no se puede elegir', () => {
    render(<Replacement />)
    expect(screen.getByRole('radio', { name: /Criterio de la tienda/ })).toBeDisabled()
  })

  it('con minItemWidth el grupo reparte las tarjetas en grilla', () => {
    render(<Replacement />)
    const grid = screen.getByRole('radio', { name: /No reemplazar/ }).closest('label')!.parentElement!
    expect(grid).toHaveClass('grid')
    expect(grid.style.gridTemplateColumns).toContain('190px')
  })

  it('muestra lo que va junto al título y el logo', () => {
    render(
      <RadioGroup label="Tarjeta" value="a">
        <RadioCard value="a" title="•••• 9090" meta={<span>Principal</span>} leading={<span>VISA</span>} align="center" />
      </RadioGroup>,
    )
    expect(screen.getByText('Principal')).toBeInTheDocument()
    expect(screen.getByText('VISA')).toBeInTheDocument()
  })
})
