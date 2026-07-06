import type { Meta, StoryObj } from '@storybook/react-vite'

import { WithTooltip } from './WithTooltip'

const meta = {
  title: 'Core/WithTooltip',
  component: WithTooltip,
} satisfies Meta<typeof WithTooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    tooltipId: 'tooltip',
    content: 'This is a tooltip',
    children: <span>Hover me</span>,
  },
}
