import type { Meta, StoryObj } from '@storybook/react-vite'

import { DetailsTitleHeader } from './DetailsTitleHeader'

const meta = {
  title: 'Details/DetailsTitleHeader/DetailsTitleHeader',
  component: DetailsTitleHeader,
} satisfies Meta<typeof DetailsTitleHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Producto',
  },
}

export const WithSubtitle: Story = {
  args: {
    title: 'Producto',
    subTitle: 'SKU-12345',
  },
}
