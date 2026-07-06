import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'

import { SmartImage } from './SmartImage'
import { consusTheme } from '../../styles/theme.default'

const renderWithTheme = (ui: React.ReactNode) =>
  render(<ThemeProvider theme={consusTheme}>{ui}</ThemeProvider>)

describe('SmartImage', () => {
  it('renders SmartImage successfully', () => {
    renderWithTheme(<SmartImage data-testid="smart-image" />)
    expect(screen.getByTestId('smart-image')).toBeInTheDocument()
  })
})
