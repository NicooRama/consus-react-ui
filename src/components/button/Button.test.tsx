import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from 'styled-components'

import { Button } from './Button'
import { consusTheme } from '../../styles/theme.default'

const renderWithTheme = (ui: React.ReactNode) =>
  render(<ThemeProvider theme={consusTheme}>{ui}</ThemeProvider>)

describe('Button', () => {
  it('renders its children', () => {
    renderWithTheme(<Button>Hello</Button>)
    expect(screen.getByRole('button', { name: 'Hello' })).toBeInTheDocument()
  })

  it('fires onClick when enabled', async () => {
    const onClick = vi.fn()
    renderWithTheme(<Button onClick={onClick}>Go</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not fire onClick when disabled', async () => {
    const onClick = vi.fn()
    // pointerEventsCheck: 0 bypasses the `pointer-events: none` guard so we can
    // assert the handler itself is wired off when disabled.
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    renderWithTheme(
      <Button onClick={onClick} disabled>
        Go
      </Button>,
    )
    await user.click(screen.getByRole('button', { name: 'Go' }))
    expect(onClick).not.toHaveBeenCalled()
  })

  it('reflects the active state via class', () => {
    renderWithTheme(<Button active>On</Button>)
    expect(screen.getByRole('button', { name: 'On' })).toHaveClass('active')
  })
})
