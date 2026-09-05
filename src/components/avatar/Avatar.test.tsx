import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Avatar, AvatarGroup } from './Avatar'

describe('Avatar', () => {
  it('sin foto muestra iniciales y conserva el nombre para el lector', () => {
    render(<Avatar name="Martina Ayala" />)
    // "MA" leído en voz alta no es un nombre, así que el nombre real va aparte.
    expect(screen.getByText('MA')).toBeInTheDocument()
    expect(screen.getByText('Martina Ayala')).toBeInTheDocument()
  })

  it('con foto usa el nombre como texto alternativo', () => {
    render(<Avatar name="Martina Ayala" src="/foto.jpg" />)
    expect(screen.getByRole('img', { name: 'Martina Ayala' })).toBeInTheDocument()
  })

  it('si la imagen falla vuelve a las iniciales', () => {
    render(<Avatar name="Martina Ayala" src="/rota.jpg" />)
    fireEvent.error(screen.getByRole('img'))

    // Un `<img>` roto deja el ícono de imagen cortada del navegador, que se ve
    // como un error en vez de como "esta persona no tiene foto".
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(screen.getByText('MA')).toBeInTheDocument()
  })

  it('el estado tiene nombre y no depende solo del color', () => {
    render(<Avatar name="Martina Ayala" status="busy" />)
    expect(screen.getByRole('status', { name: 'Ocupado' })).toBeInTheDocument()
  })

  it('sin estado no dibuja el punto', () => {
    render(<Avatar name="Martina Ayala" />)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })
})

describe('AvatarGroup', () => {
  const PEOPLE = [
    { name: 'Martina Ayala' },
    { name: 'Juan Pérez' },
    { name: 'Carla Suárez' },
    { name: 'Luis Rossi' },
    { name: 'Ana Molina' },
    { name: 'Pedro Díaz' },
  ]

  it('es una lista, así que el lector anuncia cuántos son', () => {
    render(<AvatarGroup people={PEOPLE} max={3} />)
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('resume el resto en un contador', () => {
    render(<AvatarGroup people={PEOPLE} max={4} />)
    // Apilar los seis dejaría ver una tajada de cada uno, que no identifica a
    // nadie y ocupa más que el contador.
    expect(screen.getByText('+2')).toBeInTheDocument()
  })

  it('sin excedente no dibuja el contador', () => {
    render(<AvatarGroup people={PEOPLE.slice(0, 2)} max={4} />)
    expect(screen.queryByText(/^\+/)).not.toBeInTheDocument()
  })
})
