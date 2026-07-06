import type { Meta, StoryObj } from '@storybook/react-vite'

import { GridContainer } from './GridContainer'

const meta = {
  title: 'Layout/GridContainer',
  component: GridContainer,
  args: {
    columns: 3,
    gap: 'sm',
    padding: 'md',
  },
  argTypes: {
    gap: { control: 'text' },
  },
} satisfies Meta<typeof GridContainer>

export default meta
type Story = StoryObj<typeof meta>

const boxStyle = { background: '#82ca9d', color: 'white', padding: 8 }

export const ThreeColumns: Story = {
  render: (args) => (
    <GridContainer {...args}>
      <div style={boxStyle}>One</div>
      <div style={boxStyle}>Two</div>
      <div style={boxStyle}>Three</div>
      <div style={boxStyle}>Four</div>
      <div style={boxStyle}>Five</div>
      <div style={boxStyle}>Six</div>
    </GridContainer>
  ),
}

export const TwoColumns: Story = {
  args: { columns: 2 },
  render: ThreeColumns.render,
}
