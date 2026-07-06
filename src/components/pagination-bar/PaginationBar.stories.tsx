import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { PaginationBar } from './PaginationBar'

const meta = {
  title: 'Navigation/PaginationBar',
  component: PaginationBar,
} satisfies Meta<typeof PaginationBar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    pageCount: 10,
    pageSize: 3,
    pageNumber: 0,
    onChange: ({ selected }) => console.log('page', selected),
  },
  render: (args) => {
    const [page, setPage] = useState(args.pageNumber ?? 0)
    return (
      <PaginationBar
        {...args}
        pageNumber={page}
        onChange={(selectedItem) => {
          setPage(selectedItem.selected)
          args.onChange(selectedItem)
        }}
      />
    )
  },
}

export const SinglePageHidden: Story = {
  args: {
    pageCount: 1,
    hideOnSinglePage: true,
    onChange: ({ selected }) => console.log('page', selected),
  },
}
