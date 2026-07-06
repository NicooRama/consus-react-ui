import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tag } from './Tag'

const meta = {
  title: 'Components/Tag',
  component: Tag,
  args: { children: 'Tag' },
} satisfies Meta<typeof Tag>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Clickeable: Story = { args: { onClick: () => {} } }
export const Active: Story = { args: { active: true, onClick: () => {} } }
export const Colored: Story = { args: { color: 'success.normal' } }
