import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Checkbox } from './Checkbox'

/**
 * Estos tests son la razón de ser de la reescritura: en v4 el Checkbox era un
 * `<button>` con `<div onClick>` adentro, así que TODOS ellos fallaban.
 */
describe('Checkbox', () => {
  it('se expone con role="checkbox" y estado consultable', () => {
    render(<Checkbox checked readOnly>Acepto</Checkbox>)
    const box = screen.getByRole('checkbox', { name: 'Acepto' })
    expect(box).toBeChecked()
  })

  it('se alterna con la barra espaciadora', async () => {
    const onChange = vi.fn()
    render(<Checkbox onChange={onChange}>Acepto</Checkbox>)

    await userEvent.tab()
    expect(screen.getByRole('checkbox')).toHaveFocus()

    await userEvent.keyboard(' ')
    expect(onChange).toHaveBeenCalledWith(true, expect.anything())
  })

  it('el click en el texto del label alterna el control', async () => {
    const onChange = vi.fn()
    render(<Checkbox onChange={onChange}>Acepto los términos</Checkbox>)

    await userEvent.click(screen.getByText('Acepto los términos'))
    expect(onChange).toHaveBeenCalledWith(true, expect.anything())
  })

  it('soporta el estado indeterminate, que no tiene atributo HTML', () => {
    render(<Checkbox indeterminate>Todos</Checkbox>)
    expect(screen.getByRole('checkbox')).toBePartiallyChecked()
  })

  it('no dispara onChange cuando está deshabilitado', async () => {
    const onChange = vi.fn()
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    render(<Checkbox disabled onChange={onChange}>Acepto</Checkbox>)

    await user.click(screen.getByRole('checkbox'))
    expect(onChange).not.toHaveBeenCalled()
  })

  it('asocia el mensaje de error con aria-describedby y role="alert"', () => {
    render(
      <Checkbox invalid errorText="Tenés que aceptar para continuar">
        Acepto
      </Checkbox>,
    )
    const box = screen.getByRole('checkbox')
    expect(box).toHaveAttribute('aria-invalid', 'true')
    expect(box).toHaveAccessibleDescription('Tenés que aceptar para continuar')
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  /**
   * Es lo que permite `<form>`, `FormData` y librerías como react-hook-form.
   * Un `<button>` con divs, como en v4, no participa de ningún formulario.
   */
  it('participa del formulario con name y value', () => {
    render(
      <form data-testid="form">
        <Checkbox name="terms" value="yes" defaultChecked>
          Acepto
        </Checkbox>
      </form>,
    )
    const form = screen.getByTestId('form') as HTMLFormElement
    expect([...new FormData(form).entries()]).toEqual([['terms', 'yes']])
  })

  it('un estado controlado no se desincroniza del padre', async () => {
    // El padre IGNORA el cambio y mantiene checked={false}. En v4 el useState
    // interno se ponía en true igual y la UI mentía respecto del padre.
    const onChange = vi.fn()
    render(<Checkbox checked={false} onChange={onChange}>Bloqueado</Checkbox>)

    await userEvent.click(screen.getByRole('checkbox'))

    expect(onChange).toHaveBeenCalledOnce()
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })
})
