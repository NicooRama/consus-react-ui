import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'

import { SlotTile } from './SlotTile'
import { DateTile } from '../date-tile/DateTile'
import { StepsProgress } from '../steps-progress/StepsProgress'
import { NumberedSection } from '../numbered-section/NumberedSection'
import { LineItem, SummaryRow } from '../summary-row/SummaryRow'

describe('SlotTile', () => {
  it('una franja sin cupo se ve pero no se puede elegir', () => {
    const onClick = vi.fn()
    render(<SlotTile label="15:00 a 18:00" caption="Sin cupo" disabled onClick={onClick} />)
    const slot = screen.getByRole('button', { name: /15:00 a 18:00/ })

    expect(slot).toBeDisabled()
    expect(slot).toHaveClass('border-dashed')
    fireEvent.click(slot)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('marca la elegida con aria-pressed', () => {
    render(<SlotTile label="18:00 a 21:00" caption="$3.990" selected />)
    expect(screen.getByRole('button', { name: /18:00 a 21:00/ })).toHaveAttribute('aria-pressed', 'true')
  })

  it('destaca el precio con el tono success', () => {
    render(<SlotTile label="07:00 a 11:00" caption="Envío gratis" captionTone="success" />)
    expect(screen.getByText('Envío gratis')).toHaveClass('text-success-fg')
  })
})

describe('DateTile', () => {
  it('muestra el día y marca el elegido', () => {
    render(<DateTile weekday="Lun" day={5} month="oct" selected />)
    const tile = screen.getByRole('button', { name: /Lun\s*5\s*oct/ })
    expect(tile).toHaveAttribute('aria-pressed', 'true')
    expect(tile).toHaveClass('bg-inverse')
  })
})

describe('StepsProgress', () => {
  it('dice para cada paso si está completo o pendiente', () => {
    render(
      <StepsProgress
        label="Progreso del checkout"
        steps={[
          { id: 'a', label: 'Entrega', done: true },
          { id: 'b', label: 'Pago', done: false },
        ]}
      />,
    )
    const list = screen.getByRole('list', { name: 'Progreso del checkout' })
    expect(list).toHaveTextContent('Entrega (completo)')
    expect(list).toHaveTextContent('Pago (pendiente)')
  })
})

describe('NumberedSection', () => {
  it('es una región con el nombre de su título', () => {
    render(
      <NumberedSection number={3} title="Día y horario" description="El costo depende de la franja.">
        contenido
      </NumberedSection>,
    )
    expect(screen.getByRole('region', { name: 'Día y horario' })).toHaveTextContent('contenido')
  })

  it('pinta el número de marca cuando la sección está completa', () => {
    render(<NumberedSection number={1} title="Pago" done />)
    expect(screen.getByText('1')).toHaveClass('bg-brand-solid')
  })
})

describe('SummaryRow', () => {
  it('los descuentos van en tono success y el total en grande', () => {
    render(
      <>
        <SummaryRow label="Descuentos" value="−$7.734" tone="success" />
        <SummaryRow label="Total" value="$29.000" total />
      </>,
    )
    expect(screen.getByText('−$7.734')).toHaveClass('text-success-fg')
    expect(screen.getByText('$29.000')).toHaveClass('text-xlg')
  })

  it('LineItem pone la cantidad adelante', () => {
    render(<LineItem quantity={5} name="Agua mineral" amount="$5.533" />)
    expect(screen.getByText('5×')).toBeInTheDocument()
  })
})
