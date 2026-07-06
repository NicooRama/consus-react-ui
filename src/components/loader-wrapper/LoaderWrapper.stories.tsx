import type { Meta, StoryObj } from '@storybook/react-vite'
import { LoaderWrapper } from './LoaderWrapper'

const meta = {
  title: 'Components/LoaderWrapper',
  component: LoaderWrapper,
} satisfies Meta<typeof LoaderWrapper>

export default meta
type Story = StoryObj<typeof meta>

export const Loading: Story = {
  args: { loading: true, center: true, children: 'Loaded content' },
}

export const Loaded: Story = {
  args: { loading: false, children: 'Loaded content' },
}
