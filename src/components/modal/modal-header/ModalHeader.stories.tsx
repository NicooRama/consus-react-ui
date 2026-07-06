import type { Meta, StoryObj } from '@storybook/react-vite'

import { ModalHeader } from './ModalHeader'

const meta = {
  title: 'Modal/ModalHeader',
  component: ModalHeader,
} satisfies Meta<typeof ModalHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    children: 'Title',
    onClose: () => {},
  },
}
