import type { Meta, StoryObj } from '@storybook/react-vite'
import { createColumnHelper, type ColumnDef } from '@tanstack/react-table'

import { Table } from './Table'

interface Person {
  name: string
  lastName: string
  age: number
  email: string
  phone: string
  createdAt: string
  updatedAt: string
}

const data: Person[] = [
  {
    name: 'Juan',
    lastName: 'Perez',
    age: 25,
    email: 'juan.perez@gmail.com',
    phone: '1234567890',
    createdAt: '2021-01-01',
    updatedAt: '2021-01-01',
  },
  {
    name: 'Maria',
    lastName: 'Garcia',
    age: 30,
    email: 'maria.garcia@gmail.com',
    phone: '0987654321',
    createdAt: '2021-02-15',
    updatedAt: '2021-02-15',
  },
  {
    name: 'Carlos',
    lastName: 'Lopez',
    age: 28,
    email: 'carlos.lopez@gmail.com',
    phone: '5551234567',
    createdAt: '2021-03-10',
    updatedAt: '2021-03-10',
  },
  {
    name: 'Ana',
    lastName: 'Martinez',
    age: 35,
    email: 'ana.martinez@gmail.com',
    phone: '7778889999',
    createdAt: '2021-04-20',
    updatedAt: '2021-04-20',
  },
]

const columnHelper = createColumnHelper<Person>()

const columns = [
  columnHelper.accessor('name', { header: 'Nombre', cell: (info) => info.getValue() }),
  columnHelper.accessor('lastName', { header: 'Apellido', cell: (info) => info.getValue() }),
  columnHelper.accessor('age', { header: 'Edad', cell: (info) => info.getValue() }),
  columnHelper.accessor('email', { header: 'Email', cell: (info) => info.getValue() }),
  columnHelper.accessor('phone', { header: 'Teléfono', cell: (info) => info.getValue() }),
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
    loading: true,
    loadingHeight: 350,
  },
}

export const WithSorting: Story = {
  args: {
    data,
    columns: columnsWithSorting,
    onSortingChange: (sorting) => {
      // eslint-disable-next-line no-console
      console.log(sorting)
    },
  },
}
