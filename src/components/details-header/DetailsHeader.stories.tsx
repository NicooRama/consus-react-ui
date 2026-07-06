import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { DetailsHeader } from './DetailsHeader'
import { Text } from '../text/Text'

const meta = {
  title: 'Details/DetailsHeader/DetailsHeader',
  component: DetailsHeader,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof DetailsHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    editLink: '/edit',
    confirmationText: '¿Seguro que desea eliminar?',
    showRemove: true,
    onRemoveConfirmation: () => {},
    children: <Text size="lg">Detalle</Text>,
  },
}

export const WithDetailsLink: Story = {
  args: {
    ...Default.args,
    detailsLink: '/details',
  },
}
