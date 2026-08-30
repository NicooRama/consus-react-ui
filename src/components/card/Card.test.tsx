import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { Card, CardSection } from './Card'

describe('Card', () => {
  it('lleva la clase base, que vive en @layer components', () => {
    // Es lo que permite que cualquier utility pasada por `className` la pise:
    // entre dos utilities de la misma propiedad gana la que Tailwind emite más
    // abajo, no la última del string. Las capas resuelven ese empate.
    render(<Card>contenido</Card>)
    expect(screen.getByTestId('card')).toHaveClass('consus-card')
  })

  it('no emite padding cuando no se lo piden: lo pone el token de la capa base', () => {
    render(<Card>contenido</Card>)
    expect(screen.getByTestId('card').className).not.toMatch(/\bp-/)
  })

  it('padding="none" emite p-0 para ganarle al token', () => {
    render(<Card padding="none">contenido</Card>)
    expect(screen.getByTestId('card')).toHaveClass('p-0')
  })

  it('clip recorta al radio, y no está por defecto', () => {
    const { rerender } = render(<Card>contenido</Card>)
    expect(screen.getByTestId('card')).not.toHaveClass('overflow-hidden')

    rerender(<Card clip>contenido</Card>)
    expect(screen.getByTestId('card')).toHaveClass('overflow-hidden')
  })

  it('interactive tiñe el borde pero no vuelve clickeable a la tarjeta', () => {
    // Si la tarjeta navega, adentro tiene que haber un `<a>` de verdad: un
    // `onClick` en un `<div>` no se abre en otra pestaña ni lo alcanza el teclado.
    render(<Card interactive>contenido</Card>)
    const card = screen.getByTestId('card')

    expect(card).toHaveClass('hover:border-brand-line')
    expect(card).not.toHaveClass('cursor-pointer')
    expect(card.tagName).toBe('DIV')
  })

  it('renderiza el elemento pedido por `as`', () => {
    render(
      <Card as="article" aria-label="Lista">
        contenido
      </Card>,
    )
    expect(screen.getByRole('article', { name: 'Lista' })).toBeInTheDocument()
  })

  it('el className del consumidor llega al elemento', () => {
    render(<Card className="grid grid-cols-2">contenido</Card>)
    expect(screen.getByTestId('card')).toHaveClass('grid', 'grid-cols-2')
  })
})

describe('CardSection', () => {
  it('pushToEnd empuja la sección al fondo', () => {
    // Es lo que alinea los pies entre tarjetas de una misma fila cuando sus
    // cuerpos miden distinto.
    render(<CardSection pushToEnd>pie</CardSection>)
    expect(screen.getByText('pie')).toHaveClass('mt-auto')
  })

  it('divider pone la línea del lado pedido', () => {
    const { rerender } = render(<CardSection divider="top">pie</CardSection>)
    expect(screen.getByText('pie')).toHaveClass('border-t')

    rerender(<CardSection divider="bottom">cabecera</CardSection>)
    expect(screen.getByText('cabecera')).toHaveClass('border-b')
  })

  it('spread reparte el contenido a los extremos', () => {
    render(<CardSection spread>pie</CardSection>)
    expect(screen.getByText('pie')).toHaveClass('justify-between')
  })

  it('tone="sunken" hunde el fondo', () => {
    render(<CardSection tone="sunken">pie</CardSection>)
    expect(screen.getByText('pie')).toHaveClass('bg-canvas')
  })
})
