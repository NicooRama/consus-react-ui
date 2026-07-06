import type { Meta, StoryObj } from '@storybook/react-vite'

import { FadeInAnimation } from './FadeInAnimation'

const meta = {
  title: 'Animations/FadeInAnimation',
  component: FadeInAnimation,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ overflow: 'hidden' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FadeInAnimation>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: (
      <div
        style={{
          padding: 16,
          border: '1px solid gray',
          backgroundColor: 'white',
          width: 'fit-content',
          borderRadius: 4,
        }}
      >
        Hello
      </div>
    ),
  },
}
