import type { Meta, StoryObj } from '@storybook/react-vite'
import { faCheckCircle } from '@fortawesome/free-regular-svg-icons'

import { InteractiveButton } from './InteractiveButton'

const meta = {
  title: 'Buttons/InteractiveButton',
  component: InteractiveButton,
  args: {
    icon: faCheckCircle,
    onCorner: false,
    active: false,
    color: 'primary.normal',
  },
  argTypes: {
    color: { control: 'text' },
    onCorner: { control: 'boolean' },
    active: { control: 'boolean' },
  },
} satisfies Meta<typeof InteractiveButton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Active: Story = { args: { active: true } }
