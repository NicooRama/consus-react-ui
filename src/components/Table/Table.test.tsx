import { describe, expect, it, vi } from 'vitest'
import { render, renderHook, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ColumnDef } from '@tanstack/react-table'

import { Table } from './Table'
import { TableToolbar } from './TableToolbar'
import { useDataTable } from './useDataTable'

interface Person {
  id: string
  name: string
  age: number
}

const people: Person[] = [
  { id: '1', name: 'Ana', age: 35 },
  { id: '2', name: 'Bruno', age: 28 },
  { id: '3', name: 'Carla', age: 41 },
]

const columns: ColumnDef<Person>[] = [
  { accessorKey: 'name', header: 'Nombre', enableSorting: true },
  {
    accessorKey: 'age',
    header: 'Edad',
    enableSorting: true,
    meta: { align: 'right' },
  },
]

/** Nombres de la primera columna, en el orden en que se ven. */
const renderedNames = () =>
  screen
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell')[0]?.textContent)

describe('Table', () => {
  it('renders the headers and one row per record', () => {
    render(<Table data={people} columns={columns} />)
    expect(screen.getByRole('columnheader', { name: /Nombre/ })).toBeInTheDocument()
    expect(renderedNames()).toEqual(['Ana', 'Bruno', 'Carla'])
  })

  it('shows the empty message when there is no data', () => {
    render(<Table data={[]} columns={columns} emptyMessage="Sin resultados" />)
    expect(screen.getByText('Sin resultados')).toBeInTheDocument()
  })

  it('shows the loader instead of the rows while loading', () => {
    render(<Table data={people} columns={columns} isLoading />)
    expect(screen.getByTestId('tableLoader')).toBeInTheDocument()
    expect(screen.queryByText('Ana')).not.toBeInTheDocument()
  })

  // Una columna numérica ordena descendente en el primer click (`sortDescFirst`
  // de TanStack): para números, "lo más alto primero" es lo que se espera.
  it('sorts client-side when a sortable header is activated', async () => {
    render(<Table data={people} columns={columns} />)
    await userEvent.click(screen.getByRole('button', { name: /Edad/ }))
    expect(renderedNames()).toEqual(['Carla', 'Ana', 'Bruno'])
  })

  it('delegates sorting to the server when onSortingChange is given', async () => {
    const onSortingChange = vi.fn()
    render(<Table data={people} columns={columns} onSortingChange={onSortingChange} />)
    await userEvent.click(screen.getByRole('button', { name: /Edad/ }))

    expect(onSortingChange).toHaveBeenLastCalledWith([{ id: 'age', desc: true }])
    // manualSorting: las filas quedan como las mandó el servidor.
    expect(renderedNames()).toEqual(['Ana', 'Bruno', 'Carla'])
  })

  it('makes rows clickable with the keyboard when onRowClick is given', async () => {
    const onRowClick = vi.fn()
    render(<Table data={people} columns={columns} onRowClick={onRowClick} />)

    // La fila sigue siendo `row` — no se le pisa el rol — pero es enfocable.
    const firstRow = screen.getAllByRole('row')[1]!
    firstRow.focus()
    await userEvent.keyboard('{Enter}')

    expect(onRowClick).toHaveBeenCalledWith(people[0])
  })

  it('hides the pagination controls when everything fits in one page', () => {
    render(<Table data={people} columns={columns} paginated pageSize={10} />)
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
  })

  // Más filas que el `pageSize` por defecto de TanStack (10).
  const crowd: Person[] = Array.from({ length: 12 }, (_, i) => ({
    id: String(i),
    name: `Persona ${String(i).padStart(2, '0')}`,
    age: 20 + i,
  }))

  it('does not show pagination controls when the table is not paginated', () => {
    render(<Table data={crowd} columns={columns} />)
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(renderedNames()).toHaveLength(12)
  })

  it('does not show pagination controls for a shared instance without pagination', () => {
    const Unpaginated = () => {
      const table = useDataTable({ data: crowd, columns, paginated: false })
      return <Table table={table} />
    }
    render(<Unpaginated />)
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(renderedNames()).toHaveLength(12)
  })

  it('paginates client-side', async () => {
    render(<Table data={people} columns={columns} paginated pageSize={2} />)
    expect(renderedNames()).toEqual(['Ana', 'Bruno'])

    await userEvent.click(screen.getByRole('button', { name: 'Página siguiente' }))
    expect(renderedNames()).toEqual(['Carla'])
  })

  it('still reads the v5 column extras declared outside meta', () => {
    const legacyColumns = [
      { accessorKey: 'name', header: 'Nombre', align: 'center' },
    ] as unknown as ColumnDef<Person>[]

    render(<Table data={people} columns={legacyColumns} />)
    expect(screen.getAllByRole('cell')[0]).toHaveClass('text-center')
  })
})

describe('TableToolbar', () => {
  const Composed = () => {
    const table = useDataTable({ data: people, columns })
    return (
      <>
        <TableToolbar table={table} placeholder="Buscar" />
        <Table table={table} />
      </>
    )
  }

  it('filters the shared table instance and reports the result count', async () => {
    render(<Composed />)
    expect(screen.getByText('3 resultados')).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('Buscar'), 'Car')

    expect(renderedNames()).toEqual(['Carla'])
    expect(screen.getByText('1 resultado')).toBeInTheDocument()
  })
})

describe('useDataTable', () => {
  it('does not force a row id when the rows have no id property', () => {
    const { result } = renderHook(() =>
      useDataTable({
        data: [
          { name: 'Ana', age: 1 },
          { name: 'Bruno', age: 2 },
        ],
        columns: [],
      }),
    )
    const ids = result.current.getRowModel().rows.map((row) => row.id)
    expect(new Set(ids).size).toBe(2)
  })
})
