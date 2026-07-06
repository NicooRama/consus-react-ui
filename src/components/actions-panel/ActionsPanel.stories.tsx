import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { ActionsPanel } from './ActionsPanel'

const meta = {
  title: 'Commons/ActionsPanel',
  component: ActionsPanel,
  args: {
    detailsUrl: '/details',
    editUrl: '/edit',
    confirmationMessage: '¿Está seguro que desea eliminar esto?',
    onRemove: async () => {},
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof ActionsPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
