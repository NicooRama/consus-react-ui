import type { Meta, StoryObj } from '@storybook/react-vite'

import { OptionImageCard } from './OptionImageCard'

const meta = {
  title: 'Cards/OptionImageCard',
  component: OptionImageCard,
} satisfies Meta<typeof OptionImageCard>

export default meta
type Story = StoryObj<typeof meta>

export const WithoutImage: Story = {
  args: {
    name: 'Option A',
    active: false,
  },
}

export const Active: Story = {
  args: {
    name: 'Option B',
    active: true,
  },
}
