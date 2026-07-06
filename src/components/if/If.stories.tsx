import type { Meta, StoryObj } from '@storybook/react-vite'

import { If } from './If'

const meta = {
  title: 'Commons/If',
  component: If,
  tags: ['autodocs'],
} satisfies Meta<typeof If>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    condition: true,
    children: 'Content',
  },
}
