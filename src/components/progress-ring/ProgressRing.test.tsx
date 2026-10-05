import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ProgressRing } from './ProgressRing'

const ring = () => screen.getByRole('progressbar')
const gradient = () => ring().style.background

describe('ProgressRing', () => {
  it('se anuncia como progressbar con su valor y su techo', () => {
    render(<ProgressRing value={9} max={12} label="Registro del catálogo" />)
    const bar = screen.getByRole('progressbar', { name: 'Registro del catálogo' })
    expect(bar).toHaveAttribute('aria-valuenow', '9')
    expect(bar).toHaveAttribute('aria-valuemax', '12')
    expect(bar).toHaveAttribute('aria-valuetext', '75%')
  })

  it('recorta los valores fuera de rango en vez de dibujar de más', () => {
    const { rerender } = render(<ProgressRing value={200} max={100} label="X" />)
    expect(ring()).toHaveAttribute('aria-valuenow', '100')

    rerender(<ProgressRing value={-5} max={100} label="X" />)
    expect(ring()).toHaveAttribute('aria-valuenow', '0')
  })

  it('un avance mínimo se dibuja con un piso del 3%', () => {
    render(<ProgressRing value={1} max={200} label="X" />)
    // 1 de 200 es medio grado de arco: sin el piso el anillo se vería vacío
    // justo cuando el usuario acaba de conseguir su primer avance.
    expect(ring()).toHaveAttribute('aria-valuetext', '1%')
    expect(gradient()).toContain('3%')
  })

  it('en cero no se dibuja nada de arco', () => {
    render(<ProgressRing value={0} max={10} label="X" />)
    // El piso no aplica en cero: mentiría sobre haber empezado.
    expect(gradient()).toContain('0%')
  })

  it('con max inválido no divide por cero', () => {
    render(<ProgressRing value={5} max={0} label="X" />)
    expect(ring()).toHaveAttribute('aria-valuetext', '100%')
  })

  it('pinta el arco con la intención pedida', () => {
    render(<ProgressRing value={100} label="X" intent="success" size="xl" />)
    expect(gradient()).toContain('--consus-bg-success-solid')
  })

  it('el valor se puede ocultar sin perder el ARIA', () => {
    render(<ProgressRing value={40} max={100} label="X" hideValue />)
    expect(ring()).toHaveTextContent('')
    expect(ring()).toHaveAttribute('aria-valuetext', '40%')
  })
})
