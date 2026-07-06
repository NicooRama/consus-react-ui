import type { Meta, StoryObj } from '@storybook/react-vite'

import { Icon } from './Icon'
import { icons } from './icons'

const meta = {
  title: 'Media/Icon',
  component: Icon,
  args: { icon: icons.check, width: 32, height: 32, color: 'primary.normal' },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Check: Story = {}
export const User: Story = { args: { icon: icons.user } }
export const Gallery: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {Object.entries(icons).map(([name, def]) => (
        <div key={name} style={{ textAlign: 'center', width: 64 }}>
          <Icon icon={def} width={28} height={28} color="gray.darken" />
          <div style={{ fontSize: 10 }}>{name}</div>
        </div>
      ))}
    </div>
  ),
}
