import type { Meta, StoryObj } from '@storybook/react-vite'

import { NormalContainer } from './NormalContainer'

const meta = {
  title: 'Layout/NormalContainer',
  component: NormalContainer,
  args: {
    padding: 'md',
    center: false,
    children: 'Box with spacing helpers.',
  },
  argTypes: {
    center: { control: 'boolean' },
    width: { control: 'text' },
  },
} satisfies Meta<typeof NormalContainer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Centered: Story = { args: { center: true, width: '200px' } }
