import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { RadioButton } from './RadioButton'
import { RadioButtonGroup } from '../radio-button-group/RadioButtonGroup'

/*
 * jsdom no carga el CSS de la librería, así que la apariencia de la variante no
 * se puede medir acá: lo que se verifica es el contrato que el CSS necesita —
 * que la clase `bordered` esté puesta exactamente cuando corresponde.
 */
describe('RadioButton', () => {
  it('is plain by default', () => {
    render(<RadioButton onCheck={() => {}}>Opción</RadioButton>)
    expect(screen.getByRole('button')).not.toHaveClass('bordered')
  })

  it('marks the bordered variant', () => {
    render(
      <RadioButton variant="bordered" onCheck={() => {}}>
        Opción
      </RadioButton>,
    )
    expect(screen.getByRole('button')).toHaveClass('radio', 'bordered')
  })

  it('marks checked and disabled independently of the variant', () => {
    render(
      <RadioButton variant="bordered" checked disabled onCheck={() => {}}>
        Opción
      </RadioButton>,
    )
    expect(screen.getByRole('button')).toHaveClass('bordered', 'checked', 'disabled')
  })

  it('does not report a check while disabled', async () => {
    const onCheck = vi.fn()
    render(
      <RadioButton variant="bordered" disabled onCheck={onCheck}>
        Opción
      </RadioButton>,
    )

    await userEvent.click(screen.getByRole('button'))
    expect(onCheck).not.toHaveBeenCalled()
  })
})

describe('RadioButtonGroup', () => {
  const options = ['Uno', 'Dos']

  /*
   * El default del grupo es `bordered` y no `plain`: el marco ya venía puesto
   * desde el CSS del contenedor, así que cambiarlo restilaría los grupos que ya
   * existen.
   */
  it('borders its options by default', () => {
    render(<RadioButtonGroup options={options} selected="Uno" onCheck={() => {}} />)

    for (const option of options) {
      expect(screen.getByRole('button', { name: option })).toHaveClass('bordered')
    }
  })

  it('forwards the plain variant to every option', () => {
    render(
      <RadioButtonGroup options={options} variant="plain" selected="Uno" onCheck={() => {}} />,
    )

    for (const option of options) {
      expect(screen.getByRole('button', { name: option })).not.toHaveClass('bordered')
    }
  })

  it('marks only the selected option as checked', () => {
    render(<RadioButtonGroup options={options} selected="Dos" onCheck={() => {}} />)

    expect(screen.getByRole('button', { name: 'Uno' })).not.toHaveClass('checked')
    expect(screen.getByRole('button', { name: 'Dos' })).toHaveClass('checked')
  })

  it('reports the picked option', async () => {
    const onCheck = vi.fn()
    render(<RadioButtonGroup options={options} selected="Uno" onCheck={onCheck} />)

    await userEvent.click(screen.getByRole('button', { name: 'Dos' }))
    expect(onCheck).toHaveBeenCalledWith('Dos')
  })
})
