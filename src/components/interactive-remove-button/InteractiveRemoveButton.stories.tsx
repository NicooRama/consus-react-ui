import type { Meta, StoryObj } from '@storybook/react-vite'

import { InteractiveRemoveButton } from './InteractiveRemoveButton'

const meta = {
  title: 'Buttons/InteractiveRemoveButton',
  component: InteractiveRemoveButton,
  args: {
    onCorner: false,
  },
  argTypes: {
    onCorner: { control: 'boolean' },
    active: { control: 'boolean' },
  },
} satisfies Meta<typeof InteractiveRemoveButton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
