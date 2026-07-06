import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'

import { Collapse } from './Collapse'
import { consusTheme } from '../../styles/theme.default'

const renderWithTheme = (ui: React.ReactNode) =>
  render(<ThemeProvider theme={consusTheme}>{ui}</ThemeProvider>)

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
