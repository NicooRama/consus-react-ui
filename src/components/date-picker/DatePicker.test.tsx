import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DatePicker } from './DatePicker'

describe('<DatePicker />', () => {
  it('no inline: el campo usa el chrome de los campos de Consus (mismo alto que Input)', () => {
    render(<DatePicker inline={false} selected={new Date(2026, 9, 27)} onChange={() => {}} dateFormat="dd/MM/yyyy" showTimeSelect={false} />)
    const input = screen.getByDisplayValue('27/10/2026')
    expect(input).toHaveClass('consus-field', 'consus-field-md')
  })

  it('respeta el tamaño y las clases propias', () => {
    render(<DatePicker inline={false} size="sm" className="extra" selected={new Date(2026, 9, 27)} onChange={() => {}} dateFormat="dd/MM/yyyy" showTimeSelect={false} />)
    expect(screen.getByDisplayValue('27/10/2026')).toHaveClass('consus-field', 'consus-field-sm', 'extra')
  })
})
