import type { Meta, StoryObj } from '@storybook/react-vite'
import { createColumnHelper, type ColumnDef } from '@tanstack/react-table'

import { BackofficeTable } from './BackofficeTable'
import { type BackofficeColumnExtras } from './BackofficeTableHead/BackofficeTableHead'

interface Person {
  name: string
  lastname: string
  age: number
}

const data: Person[] = [
  { name: 'Fulano', lastname: 'De Tal', age: 30 },
  { name: 'Mengano', lastname: 'De Tal', age: 28 },
  { name: 'Sutano', lastname: 'De Tal', age: 20 },
]

const columnHelper = createColumnHelper<Person>()

const columns = [
  { ...columnHelper.accessor('name', { header: 'Nombre', cell: (info) => info.getValue() }), align: 'left' },
  columnHelper.accessor('lastname', { header: 'Apellido', cell: (info) => info.getValue() }),
  columnHelper.accessor('age', { header: 'Edad', cell: (info) => info.getValue() }),
] as (ColumnDef<Person> & BackofficeColumnExtras)[]

const PersonBackofficeTable = BackofficeTable<Person>

const meta = {
  title: 'Backoffice/BackofficeTable',
  component: PersonBackofficeTable,
  tags: ['autodocs'],
} satisfies Meta<typeof PersonBackofficeTable>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    data,
    columns,
    onRowClick: (values, row) => {
      // eslint-disable-next-line no-console
      console.log(values, row)
    },
  },
}
