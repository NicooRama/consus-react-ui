import type { Meta, StoryObj } from '@storybook/react-vite'
import { ActiveIndicator } from './ActiveIndicator'

const meta = {
  title: 'Components/ActiveIndicator',
  component: ActiveIndicator,
} satisfies Meta<typeof ActiveIndicator>

export default meta
type Story = StoryObj<typeof meta>

export const Active: Story = {
  args: { active: true },
  render: (args) => <div style={{ height: 40 }}><ActiveIndicator {...args} /></div>,
}

export const Inactive: Story = {
  args: { active: false },
  render: (args) => <div style={{ height: 40 }}><ActiveIndicator {...args} /></div>,
}
