import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { InteractiveCheckIcon } from '../InteractiveCheckIcon'

/**
 * Desde v5 el theme son CSS custom properties, no un contexto de React: no hace
 * falta ningún provider para que un componente se renderice con sus tokens.
 */
const renderWithTheme = render

describe('InteractiveCheckIcon', () => {
  it('renders InteractiveCheckIcon successfully', () => {
    renderWithTheme(<InteractiveCheckIcon data-testid="interactive-check-icon" active={true} />)
    expect(screen.getByTestId('interactive-check-icon')).toBeInTheDocument()
  })
})
