import type { Meta, StoryObj } from '@storybook/react-vite'

import { SelectableCard } from './SelectableCard'
import { Text } from '../text/Text'

const meta = {
  title: 'Cards/SelectableCard',
  component: SelectableCard,
} satisfies Meta<typeof SelectableCard>

export default meta
type Story = StoryObj<typeof meta>

export const Inactive: Story = {
  args: {
    active: false,
    children: <Text>Click me to select</Text>,
  },
}

export const Active: Story = {
  args: {
    active: true,
    children: <Text>I am selected</Text>,
  },
}
