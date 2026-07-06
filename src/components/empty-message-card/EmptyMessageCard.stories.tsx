import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyMessageCard } from './EmptyMessageCard'

const meta = {
  title: 'Components/EmptyMessageCard',
  component: EmptyMessageCard,
  args: { message: 'No results found.' },
} satisfies Meta<typeof EmptyMessageCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
