import type { Meta, StoryObj } from '@storybook/react-vite'
import { InfoCard } from './InfoCard'

const meta = {
  title: 'Components/InfoCard',
  component: InfoCard,
  args: { message: 'This is an informational message.' },
} satisfies Meta<typeof InfoCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Large: Story = { args: { size: 'lg' } }
