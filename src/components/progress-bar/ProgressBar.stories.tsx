import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressBar } from './ProgressBar'

const meta = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  args: { color: 'primary.normal', completed: 50 },
  render: (args) => (
    <div style={{ width: 300 }}>
      <ProgressBar {...args} />
    </div>
  ),
} satisfies Meta<typeof ProgressBar>

export default meta
type Story = StoryObj<typeof meta>

export const Half: Story = {}
export const Full: Story = { args: { completed: 100, color: 'success.normal' } }
export const Overflow: Story = { args: { completed: 150, color: 'error.normal' } }
