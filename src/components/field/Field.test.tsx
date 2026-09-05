import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Field } from './Field'
import { Textarea } from '../textarea/Textarea'

describe('Field', () => {
  it('el label queda asociado al control', () => {
    render(
      <Field label="Umbral de alerta">
        {(field) => <input type="text" {...field} />}
      </Field>,
    )
    expect(screen.getByLabelText('Umbral de alerta')).toBeInTheDocument()
  })

  it('el nodo del mensaje existe aunque no haya texto', () => {
    const { container } = render(<Field label="X">{(field) => <input {...field} />}</Field>)
    // Varios lectores no anuncian una región `aria-live` que se monta junto con
    // su contenido: tiene que estar desde el principio.
    const described = screen.getByLabelText('X').getAttribute('aria-describedby')
    expect(described).not.toBeNull()
    expect(container.querySelector(`#${CSS.escape(described as string)}`)).not.toBeNull()
  })

  it('el error reemplaza a la ayuda en vez de sumarse', () => {
    const { rerender } = render(
      <Field label="X" helperText="Entre 1 y 60.">
        {(field) => <input {...field} />}
      </Field>,
    )
    expect(screen.getByText('Entre 1 y 60.')).toBeInTheDocument()

    rerender(
      <Field label="X" helperText="Entre 1 y 60." errorText="Ingresá un número.">
        {(field) => <input {...field} />}
      </Field>,
    )
    // Si se sumara debajo, el formulario saltaría al validar.
    expect(screen.queryByText('Entre 1 y 60.')).not.toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('Ingresá un número.')
  })

  it('con error marca el control como inválido', () => {
    render(
      <Field label="X" errorText="Mal">
        {(field) => <input {...field} />}
      </Field>,
    )
    expect(screen.getByLabelText('X')).toHaveAttribute('aria-invalid', 'true')
  })

  it('lo obligatorio se anuncia en texto, no solo con el asterisco', () => {
    render(
      <Field label="Umbral" required>
        {(field) => <input {...field} />}
      </Field>,
    )
    // Un asterisco no lo lee ningún lector.
    expect(screen.getByLabelText(/obligatorio/i)).toBeInTheDocument()
  })

  it('el label se puede ocultar sin perder la asociación', () => {
    render(
      <Field label="Buscar" hideLabel>
        {(field) => <input {...field} />}
      </Field>,
    )
    expect(screen.getByLabelText('Buscar')).toBeInTheDocument()
  })
})

describe('Textarea', () => {
  it('el contador refleja lo escrito y respeta el tope', () => {
    render(<Textarea label="Nota" maxLength={20} defaultValue="hola" />)
    expect(screen.getByText('4/20')).toBeInTheDocument()
  })

  it('sin maxLength no dibuja contador', () => {
    render(<Textarea label="Nota" defaultValue="hola" />)
    expect(screen.queryByText(/\/\d+$/)).not.toBeInTheDocument()
  })

  it('controlado: el contador sigue al valor de afuera', () => {
    const { rerender } = render(<Textarea label="Nota" maxLength={50} value="uno" onChange={() => {}} />)
    expect(screen.getByText('3/50')).toBeInTheDocument()

    rerender(<Textarea label="Nota" maxLength={50} value="uno dos" onChange={() => {}} />)
    expect(screen.getByText('7/50')).toBeInTheDocument()
  })

  it('hereda el label y el error de Field', () => {
    render(<Textarea label="Nota interna" errorText="Muy corta" />)
    expect(screen.getByLabelText('Nota interna')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Muy corta')
  })
})
