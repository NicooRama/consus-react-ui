import type { Meta, StoryObj } from '@storybook/react-vite'

import { InteractiveCheckIcon } from './InteractiveCheckIcon'

const meta = {
  title: 'Card/InteractiveCheckIcon',
  component: InteractiveCheckIcon,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ width: 25, height: 25, position: 'relative' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InteractiveCheckIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    active: true,
  },
}
