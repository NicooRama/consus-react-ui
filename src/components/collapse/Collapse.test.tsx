import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { Collapse } from './Collapse'

/**
 * Desde v5 el theme son CSS custom properties, no un contexto de React: no hace
 * falta ningún provider para que un componente se renderice con sus tokens.
 */
const renderWithTheme = render

describe('Collapse', () => {
  it('renders Collapse successfully', () => {
    renderWithTheme(
      <Collapse data-testid="collapse" title="Title">
        Content
      </Collapse>,
    )
    expect(screen.getByTestId('collapse')).toBeInTheDocument()
  })
})
