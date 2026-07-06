import type { Meta, StoryObj } from '@storybook/react-vite'

import { Popover } from './Popover'

const meta = {
  title: 'Popover/Popover',
  component: Popover,
  decorators: [
    (Story) => (
      <div
        style={{
          padding: 40,
          height: 300,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Popover>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    header: 'Title',
    content: "I'm a popover",
    isOpen: true,
    positions: ['top', 'bottom', 'left', 'right'],
    onClose: () => console.log('Closed'),
    children: <span>hover me</span>,
  },
}
