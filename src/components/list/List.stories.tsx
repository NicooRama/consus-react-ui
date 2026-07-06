import type { Meta, StoryObj } from '@storybook/react-vite'

import { List } from './List'
import { ListCard } from '../list-card/ListCard'

const meta = {
  title: 'Lists/List',
  component: List,
} satisfies Meta<typeof List>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    items: ['First item', 'Second item', 'Third item'],
  },
}

export const WithCards: Story = {
  args: {
    items: ['Apple', 'Banana', 'Cherry'],
    render: (item) => <ListCard>{item as string}</ListCard>,
    onClick: (item) => alert(String(item)),
  },
}

export const Empty: Story = {
  args: {
    items: [],
    emptyMessage: 'Nothing to show here',
  },
}

export const Paginated: Story = {
  args: {
    items: Array.from({ length: 12 }, (_, i) => `Item ${i + 1}`),
    paginated: true,
    paginationProps: { pageSize: 4 },
  },
}
