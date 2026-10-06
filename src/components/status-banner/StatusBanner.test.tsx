import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'

import { StatusBanner } from './StatusBanner'
import { ProcessSteps } from '../process-steps/ProcessSteps'
import { ItemRow } from '../item-row/ItemRow'
import { CopyButton } from '../copy-button/CopyButton'
import { StatusProgress } from '../status-progress/StatusProgress'

describe('StatusBanner', () => {
  it('anuncia los cambios de estado sin interrumpir, y los errores con urgencia', () => {
    const { rerender } = render(<StatusBanner title="Armando tu carrito" busy />)
    expect(screen.getByRole('status')).toHaveTextContent('Armando tu carrito')
    expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true')

    rerender(<StatusBanner intent="danger" title="No pudimos armar el carrito" />)
    expect(screen.getByRole('alert')).toHaveTextContent('No pudimos armar el carrito')
    expect(screen.getByRole('alert')).not.toHaveAttribute('aria-busy')
  })

  it('muestra el avance que se le pase al costado', () => {
    render(<StatusBanner title="Armando" aside={<span>2 de 4 cargados</span>} />)
    expect(screen.getByText('2 de 4 cargados')).toBeInTheDocument()
  })
})

describe('ProcessSteps', () => {
  const steps = [
    { id: 'login', label: 'Entrando', status: 'done' as const, detail: 'Listo' },
    { id: 'items', label: 'Cargando', status: 'current' as const, detail: '2 de 4' },
    { id: 'save', label: 'Guardando', status: 'upcoming' as const, detail: 'no se muestra' },
  ]

  it('marca el paso actual y dice el estado de cada uno en texto', () => {
    render(<ProcessSteps label="Avance del pedido" steps={steps} />)
    const items = screen.getByRole('list', { name: 'Avance del pedido' }).querySelectorAll('li')

    expect(items[1]).toHaveAttribute('aria-current', 'step')
    expect(items[0]).toHaveTextContent('Entrando (completo)')
    expect(items[1]).toHaveTextContent('Cargando (en curso)')
    expect(items[2]).toHaveTextContent('Guardando (pendiente)')
  })

  it('con el detalle al final, lo hecho se marca en verde', () => {
    render(<ProcessSteps steps={steps} detailPlacement="end" />)
    expect(screen.getByText('Listo')).toHaveClass('text-success-fg')
    expect(screen.getByText('2 de 4')).toHaveClass('text-info-fg')
  })

  it('no muestra el detalle de los pasos que todavía no empezaron', () => {
    render(<ProcessSteps steps={steps} />)
    expect(screen.getByText('2 de 4')).toBeInTheDocument()
    expect(screen.queryByText('no se muestra')).toBeNull()
  })
})

describe('ItemRow', () => {
  it('muestra la cantidad en la pastilla y lo que vaya al final', () => {
    render(<ItemRow title="Leche 1 L" quantity={5} imageSrc="leche.png" imageAlt="Leche" trailing={<span>Cargado</span>} />)
    expect(screen.getByText('5×')).toBeInTheDocument()
    expect(screen.getByText('Cargado')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Leche' })).not.toHaveClass('opacity-55')
  })

  it('atenúa la foto de lo que todavía no está', () => {
    render(<ItemRow title="Leche 1 L" imageSrc="leche.png" imageAlt="Leche" muted />)
    expect(screen.getByRole('img', { name: 'Leche' })).toHaveClass('opacity-55')
  })
})

describe('CopyButton', () => {
  afterEach(() => vi.useRealTimers())

  it('copia el valor y lo confirma un rato', async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })
    render(<CopyButton value="6ac2718b">ID</CopyButton>)

    await act(async () => {
      fireEvent.click(screen.getByRole('button'))
    })
    expect(writeText).toHaveBeenCalledWith('6ac2718b')
    expect(screen.getByRole('status')).toHaveTextContent('Copiado')

    act(() => {
      vi.advanceTimersByTime(1500)
    })
    expect(screen.getByRole('status')).toHaveTextContent('Copiar')
  })

  it('no dice "Copiado" si el navegador no dejó copiar', async () => {
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('denied')) } })
    render(<CopyButton value="6ac2718b" />)

    await act(async () => {
      fireEvent.click(screen.getByRole('button'))
    })
    expect(screen.getByRole('status')).toHaveTextContent('Copiar')
  })
})

describe('ProcessSteps (estados y grilla)', () => {
  const steps = [
    { id: 'a', label: 'Conectando', status: 'done' as const },
    { id: 'b', label: 'Verificando sesión', status: 'failed' as const, detail: 'Credenciales rechazadas' },
    { id: 'c', label: 'Cargando productos', status: 'upcoming' as const },
  ]

  it('marca el paso donde se cortó el proceso', () => {
    render(<ProcessSteps steps={steps} />)
    expect(screen.getByText('Verificando sesión').closest('li')).toHaveTextContent('Verificando sesión (con error)')
    expect(screen.getByText('Credenciales rechazadas')).toHaveClass('text-danger-fg')
  })

  it('en grilla muestra solo marca y nombre de cada paso', () => {
    render(<ProcessSteps steps={steps} layout="grid" label="Pasos" />)
    const list = screen.getByRole('list', { name: 'Pasos' })
    expect(list).toHaveClass('grid')
    expect(list.querySelectorAll('li')).toHaveLength(3)
    expect(screen.queryByText('Credenciales rechazadas')).toBeNull()
  })
})

describe('StatusProgress', () => {
  it('dice en qué anda y cuánto lleva', () => {
    render(<StatusProgress label="Cargando productos…" value={46.4} busy progressLabel="Avance de Coto" />)
    expect(screen.getByRole('status')).toHaveTextContent('Cargando productos…')
    expect(screen.getByText('46%')).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'Avance de Coto' })).toHaveAttribute('aria-valuenow', '46')
  })

  it('en un error esconde el porcentaje y pinta el texto en rojo', () => {
    render(<StatusProgress label="No pudimos armarlo" value={32} intent="danger" hideValue />)
    expect(screen.queryByText('32%')).toBeNull()
    expect(screen.getByRole('status')).toHaveClass('text-danger-fg')
  })
})
