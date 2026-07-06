import type { Meta, StoryObj } from '@storybook/react-vite'

import { ListItems } from './ListItems'

const meta = {
  title: 'Lists/ListItems',
  component: ListItems,
} satisfies Meta<typeof ListItems>

export default meta
type Story = StoryObj<typeof meta>

export const Unordered: Story = {
  args: {
    tag: 'ul',
    children: [<li key="1">First</li>, <li key="2">Second</li>, <li key="3">Third</li>],
  },
}

export const Ordered: Story = {
  args: {
    tag: 'ol',
    children: [<li key="1">First</li>, <li key="2">Second</li>, <li key="3">Third</li>],
  },
}
