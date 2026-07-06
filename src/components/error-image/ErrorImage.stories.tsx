import type { Meta, StoryObj } from '@storybook/react-vite'

import { ErrorImage } from './ErrorImage'

const meta = {
  title: 'Layout/ErrorImage',
  component: ErrorImage,
} satisfies Meta<typeof ErrorImage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    'data-testid': 'error-image',
  },
}
