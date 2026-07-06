import type { Meta, StoryObj } from '@storybook/react-vite'

import { ListCard } from './ListCard'

const meta = {
  title: 'Cards/ListCard',
  component: ListCard,
} satisfies Meta<typeof ListCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'A simple list card',
  },
}

export const Active: Story = {
  args: {
    children: 'An active list card',
    active: true,
  },
}

export const Clickable: Story = {
  args: {
    children: 'Click me',
    onClick: () => alert('clicked'),
  },
}
