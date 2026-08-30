import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { Text } from './Text'

describe('Text', () => {
  /**
   * La razón de ser de la reescritura de v5.1.
   *
   * Con las props resueltas a un objeto `style`, ninguna clase podía pisarlas:
   * un estilo inline gana siempre. Eso obligaba a los consumidores a escribir
   * `!important`, y hacía que el CSS de un contenedor padre no tuviera efecto
   * sobre el texto de adentro.
   */
  it('resuelve las props tipográficas a clases, no a estilos inline', () => {
    render(
      <Text size="lg" weight="bold" color="subtle" align="center" uppercase>
        Hola
      </Text>,
    )
    const text = screen.getByText('Hola')

    expect(text).toHaveClass('text-lg', 'font-bold', 'text-fg-subtle', 'text-center', 'uppercase')
    expect(text.style.fontSize).toBe('')
    expect(text.style.fontWeight).toBe('')
    expect(text.style.color).toBe('')
    expect(text.style.textAlign).toBe('')
  })

  it('un tamaño arbitrario cae al escape inline', () => {
    // No hay clase posible: el CSS de la librería ya está compilado cuando ese
    // valor aparece en la app del consumidor.
    render(<Text size={13 as never}>Hola</Text>)
    expect(screen.getByText('Hola').style.fontSize).toBe('13px')
  })

  it('sin color ni intent no emite color y hereda del contenedor', () => {
    render(<Text>Hola</Text>)
    const text = screen.getByText('Hola')

    expect(text.className).not.toMatch(/text-fg/)
    expect(text.style.color).toBe('')
  })

  it('intent pisa a color', () => {
    render(
      <Text color="subtle" intent="danger">
        Hola
      </Text>,
    )
    const text = screen.getByText('Hola')

    expect(text).toHaveClass('text-danger-fg')
    expect(text).not.toHaveClass('text-fg-subtle')
  })

  it('lines recorta a N renglones y truncate a uno', () => {
    const { rerender } = render(<Text lines={2}>Hola</Text>)
    expect(screen.getByText('Hola')).toHaveClass('line-clamp-2')

    rerender(<Text truncate>Hola</Text>)
    expect(screen.getByText('Hola')).toHaveClass('truncate')
  })

  it('lines gana sobre truncate: son mecanismos distintos y juntos se pelean', () => {
    render(
      <Text lines={3} truncate>
        Hola
      </Text>,
    )
    const text = screen.getByText('Hola')

    expect(text).toHaveClass('line-clamp-3')
    expect(text).not.toHaveClass('truncate')
  })

  it('renderiza el tag pedido', () => {
    render(<Text tag="h2">Título</Text>)
    expect(screen.getByRole('heading', { level: 2, name: 'Título' })).toBeInTheDocument()
  })

  it('un padding con token sale por clase y uno arbitrario por estilo', () => {
    const { rerender } = render(<Text padding="md">Hola</Text>)
    expect(screen.getByText('Hola')).toHaveClass('p-md')

    rerender(<Text padding="7px 3px">Hola</Text>)
    expect(screen.getByText('Hola').style.padding).toBe('7px 3px')
  })

  it('acepta textAlign, el nombre deprecado', () => {
    render(<Text textAlign="right">Hola</Text>)
    expect(screen.getByText('Hola')).toHaveClass('text-right')
  })
})
