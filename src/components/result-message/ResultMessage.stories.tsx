import type { Meta, StoryObj } from '@storybook/react-vite'
import { ResultMessage } from './ResultMessage'

const meta = {
  title: 'Components/ResultMessage',
  component: ResultMessage,
  args: { title: 'Success!', message: 'Your operation completed successfully.' },
} satisfies Meta<typeof ResultMessage>

export default meta
type Story = StoryObj<typeof meta>

export const Success: Story = {}

export const WithButton: Story = {
  args: { buttonText: 'Continue', onButtonClick: () => {} },
}

export const Error: Story = {
  args: { error: true, message: 'Please try again later.' },
}
