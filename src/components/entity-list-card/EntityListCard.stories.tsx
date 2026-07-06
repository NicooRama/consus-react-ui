import type { Meta, StoryObj } from '@storybook/react-vite'

import { EntityListCard } from './EntityListCard'
import { Text } from '../text/Text'

const meta = {
  title: 'Cards/EntityListCard',
  component: EntityListCard,
} satisfies Meta<typeof EntityListCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: <Text>An entity row</Text>,
  },
}

export const Removable: Story = {
  args: {
    children: <Text>Hover to reveal the delete button</Text>,
    onClickRemove: () => alert('removed'),
  },
}
