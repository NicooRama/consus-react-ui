import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from 'styled-components'

import { Input } from './Input'
import { consusTheme } from '../../styles/theme.default'

const renderWithTheme = (ui: React.ReactNode) =>
  render(<ThemeProvider theme={consusTheme}>{ui}</ThemeProvider>)

describe('Input', () => {
  it('associates the label with the field', () => {
    renderWithTheme(<Input label="Email" />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
  })

  it('shows error text and marks the field invalid', () => {
    renderWithTheme(<Input label="Email" errorText="Required" />)
    expect(screen.getByText('Required')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
  })

  it('emits the raw value when rawValue is set with a mask', async () => {
    const onTextChange = vi.fn()
    renderWithTheme(<Input label="Phone" mask="(###) ###" rawValue onTextChange={onTextChange} />)
    await userEvent.type(screen.getByLabelText('Phone'), '12')
    expect(onTextChange).toHaveBeenLastCalledWith('12')
  })

  it('toggles password visibility', async () => {
    renderWithTheme(<Input label="Password" type="password" />)
    const field = screen.getByLabelText('Password')
    expect(field).toHaveAttribute('type', 'password')
    await userEvent.click(screen.getByRole('button'))
    expect(field).toHaveAttribute('type', 'text')
  })
})
