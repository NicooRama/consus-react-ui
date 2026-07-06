import type { Meta, StoryObj } from '@storybook/react-vite'

import { NewEntityCard } from './NewEntityCard'

const meta = {
  title: 'Cards/NewEntityCard',
  component: NewEntityCard,
} satisfies Meta<typeof NewEntityCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    description: 'Add a new entity',
    onClick: () => alert('add'),
  },
}
