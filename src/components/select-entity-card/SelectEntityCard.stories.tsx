import type { Meta, StoryObj } from '@storybook/react-vite'

import { SelectEntityCard } from './SelectEntityCard'

const meta = {
  title: 'Cards/SelectEntityCard',
  component: SelectEntityCard,
} satisfies Meta<typeof SelectEntityCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    text: 'Select an entity to see its details',
  },
}
