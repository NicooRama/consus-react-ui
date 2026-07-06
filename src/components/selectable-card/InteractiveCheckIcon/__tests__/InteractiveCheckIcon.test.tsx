import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'

import { InteractiveCheckIcon } from '../InteractiveCheckIcon'
import { consusTheme } from '../../../../styles/theme.default'

const renderWithTheme = (ui: React.ReactNode) =>
  render(<ThemeProvider theme={consusTheme}>{ui}</ThemeProvider>)

describe('InteractiveCheckIcon', () => {
  it('renders InteractiveCheckIcon successfully', () => {
    renderWithTheme(<InteractiveCheckIcon data-testid="interactive-check-icon" active={true} />)
    expect(screen.getByTestId('interactive-check-icon')).toBeInTheDocument()
  })
})
