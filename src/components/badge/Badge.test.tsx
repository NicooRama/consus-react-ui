import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { Badge } from './Badge'

describe('Badge', () => {
  it('renderiza un span: un badge suele ir dentro de un párrafo o una celda', () => {
    render(<Badge>Vencido</Badge>)
    expect(screen.getByText('Vencido').tagName).toBe('SPAN')
  })

  it('xs es un tamaño real y no un alias de sm', () => {
    // En v5.0 `xs` mapeaba a `sm`, así que la pastilla minúscula que va dentro
    // de otro componente había que escribirla a mano en cada lugar.
    render(<Badge size="xs">−18%</Badge>)
    const badge = screen.getByText('−18%')

    expect(badge).toHaveClass('text-xxs', 'py-0')
    expect(badge).not.toHaveClass('text-xs')
  })

  it('shape="rounded" cambia la cápsula por esquinas suaves', () => {
    const { rerender } = render(<Badge>Estado</Badge>)
    expect(screen.getByText('Estado')).toHaveClass('rounded-full')

    rerender(<Badge shape="rounded">Estado</Badge>)
    expect(screen.getByText('Estado')).toHaveClass('rounded-sm')
  })

  it('bordered agrega el borde del intent', () => {
    render(
      <Badge intent="success" bordered>
        −18%
      </Badge>,
    )
    expect(screen.getByText('−18%')).toHaveClass('border-success-line')
  })

  it('bordered no duplica el borde del énfasis outline', () => {
    render(
      <Badge intent="success" variant="outline" bordered>
        −18%
      </Badge>,
    )
    const badge = screen.getByText('−18%')
    const borders = badge.className.match(/border-success-line/g) ?? []

    expect(borders).toHaveLength(1)
  })

  it('mapea los nombres de v4 a intent + énfasis soft', () => {
    render(<Badge variant="error">Falló</Badge>)
    expect(screen.getByText('Falló')).toHaveClass('bg-danger-soft', 'text-danger-fg')
  })

  it('pending deja de ser idéntico a warning', () => {
    // En v4 los dos usaban la escala `warn`, así que `pending` no comunicaba
    // nada distinto. Ahora es neutral, que es lo que un estado sin resolver lee.
    render(<Badge variant="pending">Pendiente</Badge>)
    expect(screen.getByText('Pendiente')).toHaveClass('bg-neutral-soft')
  })
})
