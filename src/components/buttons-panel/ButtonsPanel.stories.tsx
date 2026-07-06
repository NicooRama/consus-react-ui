import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { ButtonsPanel } from './ButtonsPanel'

const meta = {
  title: 'Commons/ButtonsPanel',
  component: ButtonsPanel,
  args: {
    detailsLink: '/details',
    editLink: '/edit',
    confirmationText: '¿Está seguro que desea eliminar esto?',
    onRemoveConfirmation: async () => {},
    showDetails: true,
    showRemove: true,
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof ButtonsPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
