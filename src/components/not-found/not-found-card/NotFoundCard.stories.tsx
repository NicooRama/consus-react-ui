import type { Meta, StoryObj } from '@storybook/react-vite'

import { NotFoundCard } from './NotFoundCard'

const meta = {
  title: 'Layout/NotFound/NotFoundCard',
  component: NotFoundCard,
} satisfies Meta<typeof NotFoundCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    message: 'Not Found',
    onClick: () => {},
  },
}
