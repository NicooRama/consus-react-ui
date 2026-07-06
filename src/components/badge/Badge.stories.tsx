import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: { children: 'Badge' },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = { args: { variant: 'primary' } }
export const Success: Story = { args: { variant: 'success', children: 'ACTIVO' } }
export const Error: Story = { args: { variant: 'error', children: 'INACTIVO' } }
export const Warning: Story = { args: { variant: 'warning' } }
export const Info: Story = { args: { variant: 'info' } }
