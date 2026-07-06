import type { Meta, StoryObj } from '@storybook/react-vite'

import { Text } from './Text'

const meta = {
  title: 'Typography/Text',
  component: Text,
  args: { children: 'The quick brown fox', size: 'md', weight: 'regular', color: 'solid' },
  argTypes: {
    size: { control: 'select', options: ['xxs', 'xs', 'sm', 'md', 'lg', 'xlg', 'xxlg', 'xxxlg'] },
    weight: { control: 'inline-radio', options: ['light', 'regular', 'semiBold', 'bold'] },
    tag: { control: 'select', options: ['p', 'h1', 'h2', 'h3', 'span', 'div'] },
    uppercase: { control: 'boolean' },
    underline: { control: 'boolean' },
  },
} satisfies Meta<typeof Text>

export default meta
type Story = StoryObj<typeof meta>

export const Body: Story = {}
export const Heading: Story = { args: { tag: 'h2', size: 'xlg', weight: 'bold' } }
export const Fade: Story = { args: { color: 'fade' } }
export const Themed: Story = { args: { color: 'primary.normal', weight: 'semiBold' } }
