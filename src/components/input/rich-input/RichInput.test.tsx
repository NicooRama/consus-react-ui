import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'

import { RichInput } from './RichInput'

/**
 * Desde v5 el theme son CSS custom properties, no un contexto de React: no hace
 * falta ningún provider para que un componente se renderice con sus tokens.
 */
const renderWithTheme = render

describe('RichInput', () => {
  it('renders the formatting toolbar', () => {
    renderWithTheme(<RichInput onChange={() => {}} />)
    // Toolbar exposes each control with an accessible label.
    expect(screen.getByRole('button', { name: 'Negrita' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Lista ordenada' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Encabezado 1' })).toBeInTheDocument()
  })

  it('loads initial HTML content into the editor', async () => {
    renderWithTheme(<RichInput onChange={() => {}} initialValue="<p>Hola mundo</p>" />)
    await waitFor(() => expect(screen.getByText('Hola mundo')).toBeInTheDocument())
  })

  it('exposes a contenteditable surface', () => {
    renderWithTheme(<RichInput onChange={vi.fn()} placeholder="Escribí…" />)
    expect(document.querySelector('[contenteditable="true"]')).toBeTruthy()
  })
})
