import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeaderTitleCard } from './HeaderTitleCard'

const meta = {
  title: 'Components/HeaderTitleCard',
  component: HeaderTitleCard,
  args: { text: 'Section title', active: true, onEditClick: () => {} },
} satisfies Meta<typeof HeaderTitleCard>

export default meta
type Story = StoryObj<typeof meta>

export const Active: Story = {}
export const Inactive: Story = { args: { active: false } }
export const NoEditButton: Story = { args: { showEditButton: false } }
