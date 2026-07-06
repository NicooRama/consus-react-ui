import type { Meta, StoryObj } from '@storybook/react-vite'

import { FlexContainer } from './FlexContainer'

const meta = {
  title: 'Layout/FlexContainer',
  component: FlexContainer,
  args: {
    gap: 'sm',
    direction: 'row',
    padding: 'md',
  },
  argTypes: {
    direction: { control: 'inline-radio', options: ['row', 'column'] },
    gap: { control: 'text' },
  },
} satisfies Meta<typeof FlexContainer>

export default meta
type Story = StoryObj<typeof meta>

const boxStyle = { background: '#8884d8', color: 'white', padding: 8 }

export const Row: Story = {
  render: (args) => (
    <FlexContainer {...args}>
      <div style={boxStyle}>One</div>
      <div style={boxStyle}>Two</div>
      <div style={boxStyle}>Three</div>
    </FlexContainer>
  ),
}

export const Column: Story = {
  args: { direction: 'column' },
  render: Row.render,
}
