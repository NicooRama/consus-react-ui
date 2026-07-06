import type { Meta, StoryObj } from '@storybook/react-vite'

import { VideoFrame } from './VideoFrame'

const meta = {
  title: 'Media/VideoFrame',
  component: VideoFrame,
  args: {
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    normalizeUrl: true,
  },
  argTypes: {
    normalizeUrl: { control: 'boolean' },
  },
} satisfies Meta<typeof VideoFrame>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div style={{ width: 640 }}>
      <VideoFrame {...args} />
    </div>
  ),
}
