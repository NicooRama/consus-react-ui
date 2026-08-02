import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Button } from './Button'

/**
 * Desde v5 el theme son CSS custom properties, no un contexto de React: no hace
 * falta ningún provider para que un componente se renderice con sus tokens.
 */
const renderWithTheme = render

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

describe('Button — compatibilidad v4', () => {
  it('mapea las variantes viejas a las nuevas', () => {
    renderWithTheme(
      <>
        <Button variant="primary">A</Button>
        <Button variant="secondary">B</Button>
        <Button variant="tertiary">C</Button>
      </>,
    )
    expect(screen.getByRole('button', { name: 'A' })).toHaveClass('bg-brand-solid')
    expect(screen.getByRole('button', { name: 'B' })).toHaveClass('border-brand-line')
    expect(screen.getByRole('button', { name: 'C' })).toHaveClass('border-transparent')
  })

  it('mapea el token de color legacy al intent', () => {
    renderWithTheme(<Button intent="danger">Borrar</Button>)
    expect(screen.getByRole('button')).toHaveClass('bg-danger-solid')
  })

  /**
   * `active` tiene default `false` en v4, así que no puede mapearse directo a
   * `aria-pressed`: un `aria-pressed="false"` en cada botón haría que el lector
   * anuncie "no presionado" en botones que no son toggles.
   */
  it('no emite aria-pressed en un botón que no es toggle', () => {
    renderWithTheme(<Button>Guardar</Button>)
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-pressed')
  })

  it('emite aria-pressed cuando es toggle', () => {
    renderWithTheme(<Button pressed>Negrita</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('Button — estados v5', () => {
  it('loading deshabilita, marca aria-busy y anuncia el estado', () => {
    renderWithTheme(<Button loading>Guardar</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toBeDisabled()
    expect(btn).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('Cargando')
  })

  it('no dispara onClick durante loading', async () => {
    const onClick = vi.fn()
    const user = userEvent.setup({ pointerEventsCheck: 0 })
    renderWithTheme(
      <Button loading onClick={onClick}>
        Guardar
      </Button>,
    )
    await user.click(screen.getByRole('button'))
    expect(onClick).not.toHaveBeenCalled()
  })

  /**
   * Un `<button disabled>` sale del orden de tabulación, así que un tooltip que
   * explique POR QUÉ está deshabilitado nunca se puede leer. `aria-disabled`
   * mantiene el botón enfocable pero inerte.
   */
  it('aria-disabled deja el botón enfocable pero sin acción', async () => {
    const onClick = vi.fn()
    renderWithTheme(
      <Button aria-disabled onClick={onClick}>
        Sin stock
      </Button>,
    )
    const btn = screen.getByRole('button')

    await userEvent.tab()
    expect(btn).toHaveFocus()

    await userEvent.click(btn)
    expect(onClick).not.toHaveBeenCalled()
    expect(btn).toHaveClass('text-fg-disabled')
  })

  it('iconOnly sin aria-label avisa en desarrollo', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    renderWithTheme(<Button iconOnly>{'×'}</Button>)
    expect(spy).toHaveBeenCalledWith(expect.stringContaining('aria-label'))
    spy.mockRestore()
  })

  it('renderiza como otro elemento con asChild', () => {
    renderWithTheme(
      <Button asChild="a" href="/algo">
        Ir
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Ir' })
    // `type` es inválido en un <a>: no debe filtrarse.
    expect(link).not.toHaveAttribute('type')
  })
})
