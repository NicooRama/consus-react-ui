import type { Meta, StoryObj } from '@storybook/react-vite'

import { Card } from './Card'
import { Text } from '../text/Text'
import { Spacing } from '../spacing/Spacing'
import { Button } from '../button/Button'

const meta = {
  title: 'Layout/Card',
  component: Card,
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card>
      <Text size="lg" weight="semiBold">
        Card title
      </Text>
      <Spacing spacing="sm" />
      <Text color="fade">Some supporting copy inside the card.</Text>
      <Spacing spacing="md" />
      <Button>Action</Button>
    </Card>
  ),
}
