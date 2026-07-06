import type { Meta, StoryObj } from '@storybook/react-vite'

import { Collapse } from './Collapse'

const meta = {
  title: 'Commons/Collapse',
  component: Collapse,
  tags: ['autodocs'],
} satisfies Meta<typeof Collapse>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    title: 'Click me!',
    children:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam sit amet tortor sed ante ultricies ornare ut non est. Vestibulum ullamcorper iaculis vulputate. Phasellus bibendum massa ante, sed varius tellus malesuada sed. Proin consequat euismod urna, ut consequat turpis tristique non. Phasellus sit amet neque egestas, viverra metus placerat, eleifend massa. Suspendisse potenti. Ut laoreet nibh ac lacus porta feugiat. Ut sed varius tortor.',
  },
}
