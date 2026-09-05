import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { BottomSheet } from '../bottom-sheet/BottomSheet'
import { Drawer } from '../drawer/Drawer'
import { Modal } from '../modal/Modal'

/**
 * jsdom no implementa `showModal()` ni `close()`.
 *
 * `useModalDialog` ya cae al atributo `open` cuando faltan, así que el
 * componente funciona igual — pero acá se los agrega para poder verificar que
 * se usa la ruta nativa cuando existe, que es la que corre en un navegador.
 */
beforeAll(() => {
  if (typeof HTMLDialogElement === 'undefined') return
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open')
  }
})

const Host = ({ initial = false }: { initial?: boolean }) => {
  const [open, setOpen] = useState(initial)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Abrir
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Guardar como canasta"
        description="Se guardan los 8 productos."
        footer={<button type="button">Guardar</button>}
      >
        <p>Cuerpo</p>
      </Modal>
    </>
  )
}

describe('Modal', () => {
  it('el título nombra al diálogo por aria-labelledby', async () => {
    render(<Host />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))

    // El nombre sale del título en vez de un `aria-label` duplicado: si el
    // título cambia, el nombre accesible lo sigue.
    const dialog = screen.getByRole('dialog', { name: 'Guardar como canasta' })
    expect(dialog).toHaveAttribute('open')
    expect(dialog).toHaveAccessibleDescription('Se guardan los 8 productos.')
  })

  it('el botón de cerrar dispara onClose', async () => {
    render(<Host />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir' }))
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('devuelve el foco a quien lo abrió', async () => {
    render(<Host />)
    const trigger = screen.getByRole('button', { name: 'Abrir' })
    await userEvent.click(trigger)
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar' }))
    expect(trigger).toHaveFocus()
  })

  it('la X se puede ocultar para decisiones obligatorias', async () => {
    const onClose = vi.fn()
    render(<Modal open onClose={onClose} title="Elegí una opción" hideCloseButton />)
    expect(screen.queryByRole('button', { name: 'Cerrar' })).not.toBeInTheDocument()
  })

  it('bloquea el scroll del fondo mientras está abierto', () => {
    const { rerender } = render(<Modal open={false} onClose={vi.fn()} title="X" />)
    expect(document.body.style.overflow).not.toBe('hidden')

    rerender(<Modal open onClose={vi.fn()} title="X" />)
    expect(document.body.style.overflow).toBe('hidden')

    rerender(<Modal open={false} onClose={vi.fn()} title="X" />)
    expect(document.body.style.overflow).not.toBe('hidden')
  })
})

describe('Drawer', () => {
  it('encabezado y pie quedan fuera del área que scrollea', () => {
    render(
      <Drawer open onClose={vi.fn()} title="Filtros" footer={<button type="button">Aplicar</button>}>
        <p>Contenido</p>
      </Drawer>,
    )
    // "Aplicar" tiene que seguir visible con muchos filtros, que es justo
    // cuando más se lo necesita.
    const footer = screen.getByRole('button', { name: 'Aplicar' }).parentElement
    expect(footer?.className).toContain('flex-none')
  })
})

describe('BottomSheet', () => {
  it('el título se puede ocultar sin perder el nombre accesible', () => {
    render(
      <BottomSheet open onClose={vi.fn()} title="Ordenar por" hideTitle>
        <p>Opciones</p>
      </BottomSheet>,
    )
    expect(screen.getByRole('dialog', { name: 'Ordenar por' })).toBeInTheDocument()
  })
})
