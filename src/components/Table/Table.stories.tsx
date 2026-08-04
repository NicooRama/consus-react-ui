import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { createColumnHelper, type ColumnDef } from '@tanstack/react-table'

import { Table } from './Table'
import { TableToolbar } from './TableToolbar'
import { useDataTable } from './useDataTable'

interface Person {
  id: string
  name: string
  lastName: string
  age: number
  email: string
  phone: string
  createdAt: string
}

const data: Person[] = [
  {
    id: '1',
    name: 'Juan',
    lastName: 'Perez',
    age: 25,
    email: 'juan.perez@gmail.com',
    phone: '1234567890',
    createdAt: '2021-01-01',
  },
  {
    id: '2',
    name: 'Maria',
    lastName: 'Garcia',
    age: 30,
    email: 'maria.garcia@gmail.com',
    phone: '0987654321',
    createdAt: '2021-02-15',
  },
  {
    id: '3',
    name: 'Carlos',
    lastName: 'Lopez',
    age: 28,
    email: 'carlos.lopez@gmail.com',
    phone: '5551234567',
    createdAt: '2021-03-10',
  },
  {
    id: '4',
    name: 'Ana',
    lastName: 'Martinez',
    age: 35,
    email: 'ana.martinez@gmail.com',
    phone: '7778889999',
    createdAt: '2021-04-20',
  },
]

/** Cuatro personas repetidas hasta tener suficiente para paginar. */
const manyPeople: Person[] = Array.from({ length: 27 }, (_, i) => ({
  ...(data[i % data.length] as Person),
  id: String(i + 1),
  age: 20 + (i % 40),
}))

const columnHelper = createColumnHelper<Person>()

const columns = [
  columnHelper.accessor('name', {
    header: 'Nombre',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('lastName', {
    header: 'Apellido',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('age', {
    header: 'Edad',
    cell: (info) => info.getValue(),
    meta: { align: 'right', width: '80px' },
  }),
  columnHelper.accessor('email', {
    header: 'Email',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('phone', {
    header: 'Teléfono',
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor('createdAt', {
    header: 'Fecha de creación',
    cell: (info) => info.getValue(),
  }),
] as ColumnDef<Person>[]

const columnsWithSorting = [
  columnHelper.accessor('name', {
    header: 'Nombre',
    cell: (info) => info.getValue(),
    enableSorting: true,
  }),
  columnHelper.accessor('lastName', {
    header: 'Apellido',
    cell: (info) => info.getValue(),
    enableSorting: true,
  }),
  columnHelper.accessor('age', {
    header: 'Edad',
    cell: (info) => info.getValue(),
    enableSorting: true,
    meta: { align: 'right' },
  }),
  columnHelper.accessor('email', {
    header: 'Email',
    cell: (info) => info.getValue(),
    enableSorting: true,
  }),
] as ColumnDef<Person>[]

const PersonTable = Table<Person>

const meta = {
  title: 'Table/Table',
  component: PersonTable,
  tags: ['autodocs'],
} satisfies Meta<typeof PersonTable>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    data,
    columns,
  },
}

export const WithoutData: Story = {
  args: {
    data: [],
    columns,
  },
}

export const Loading: Story = {
  args: {
    data,
    columns,
    isLoading: true,
    loadingHeight: 350,
  },
}

/** Orden del lado del cliente: alcanza con `enableSorting` en la columna. */
export const WithSorting: Story = {
  args: {
    data,
    columns: columnsWithSorting,
  },
}

/** Con `onSortingChange` el orden pasa a resolverlo el servidor. */
export const WithServerSorting: Story = {
  args: {
    data,
    columns: columnsWithSorting,
    onSortingChange: (sorting) => {
      // eslint-disable-next-line no-console
      console.log(sorting)
    },
  },
}

export const Clickable: Story = {
  args: {
    data,
    columns,
    onRowClick: (row) => {
      // eslint-disable-next-line no-console
      console.log('fila', row)
    },
  },
}

/**
 * La forma recomendada: la instancia vive en el consumidor, así el toolbar puede
 * ubicarse donde convenga y compartir el estado con la tabla.
 */
export const WithToolbarAndPagination: Story = {
  args: { data: manyPeople, columns },
  render: () => {
    const table = useDataTable({ data: manyPeople, columns, pageSize: 8 })
    return (
      <>
        <TableToolbar table={table} placeholder="Buscar persona…" />
        <Table table={table} />
      </>
    )
  },
}

/** La misma instancia alimenta al toolbar y a la tabla, más un estado de carga propio. */
export const Controlled: Story = {
  args: { data: manyPeople, columns },
  render: () => {
    const [loading, setLoading] = useState(false)
    const table = useDataTable({ data: manyPeople, columns, pageSize: 5 })
    return (
      <>
        <TableToolbar table={table}>
          <button type="button" onClick={() => setLoading((v) => !v)}>
            toggle loading
          </button>
        </TableToolbar>
        <Table table={table} isLoading={loading} loadingHeight={300} />
      </>
    )
  },
}
