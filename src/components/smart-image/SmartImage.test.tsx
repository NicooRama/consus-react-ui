import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { SmartImage } from './SmartImage'

/**
 * Desde v5 el theme son CSS custom properties, no un contexto de React: no hace
 * falta ningún provider para que un componente se renderice con sus tokens.
 */
const renderWithTheme = render

describe('SmartImage', () => {
  it('renders SmartImage successfully', () => {
    renderWithTheme(<SmartImage data-testid="smart-image" />)
    expect(screen.getByTestId('smart-image')).toBeInTheDocument()
  })
})
