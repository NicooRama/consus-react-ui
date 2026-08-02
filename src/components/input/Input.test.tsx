import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Input } from './Input'

/**
 * Desde v5 el theme son CSS custom properties, no un contexto de React: no hace
 * falta ningún provider para que un componente se renderice con sus tokens.
 */
const renderWithTheme = render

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
