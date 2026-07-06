import type { Meta, StoryObj } from '@storybook/react-vite'
import { Description } from './Description'

const meta = {
  title: 'Components/Description',
  component: Description,
} satisfies Meta<typeof Description>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    content:
      '<p>First paragraph.</p><ul><li>Item one</li><li>Item two</li></ul><blockquote>A quote.</blockquote>',
  },
}
