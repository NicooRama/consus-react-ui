import type { Meta, StoryObj } from '@storybook/react-vite'
import { TagList } from './TagList'

const meta = {
  title: 'Components/TagList',
  component: TagList,
} satisfies Meta<typeof TagList>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { items: ['One', 'Two', 'Three'] },
}

export const Selectable: Story = {
  args: { items: ['One', 'Two', 'Three'], selected: 'Two', onChange: () => {} },
}
