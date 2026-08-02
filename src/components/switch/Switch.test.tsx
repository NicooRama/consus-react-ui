import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Switch } from './Switch'

describe('Switch', () => {
  /**
   * `role="switch"` hace que el lector diga "activado/desactivado" y no
   * "marcado/no marcado". La diferencia importa: un switch aplica el cambio de
   * inmediato, un checkbox espera un submit.
   */
  it('se expone con role="switch"', () => {
    render(<Switch checked readOnly>Notificaciones</Switch>)
    expect(screen.getByRole('switch', { name: 'Notificaciones' })).toBeChecked()
  })

  it('se alterna con la barra espaciadora', async () => {
    const onChange = vi.fn()
    render(<Switch onChange={onChange}>Notificaciones</Switch>)

    await userEvent.tab()
    expect(screen.getByRole('switch')).toHaveFocus()

    await userEvent.keyboard(' ')
    expect(onChange).toHaveBeenCalledWith(true, expect.anything())
  })

  it('no dispara onChange cuando está deshabilitado', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    render(<Switch disabled onChange={onChange}>Notificaciones</Switch>)

    await user.click(screen.getByRole('switch'))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('acepta las props deprecadas de v4 sin filtrarlas al DOM', () => {
    render(
      <Switch checked readOnly checkedText="Sí" unCheckedText="No" width={120}>
        Activo
      </Switch>,
    )
    const el = screen.getByRole('switch')
    expect(el).not.toHaveAttribute('checkedText')
    expect(el).not.toHaveAttribute('width')
  })
})
