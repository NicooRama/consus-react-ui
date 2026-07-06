import type { Meta, StoryObj } from '@storybook/react-vite'

import { InteractiveButtonsPanel } from './InteractiveButtonsPanel'

const meta = {
  title: 'Commons/InteractiveButtonsPanel',
  component: InteractiveButtonsPanel,
  args: {
    showRemove: true,
    warningMessage: 'Warning message',
    onAcceptRemove: () => console.log('clicked'),
    onEditClick: () => console.log('clicked'),
  },
  decorators: [
    (Story) => (
      <div style={{ width: 50, height: 50, position: 'relative' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof InteractiveButtonsPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
