import type { Meta, StoryObj } from '@storybook/react-vite'

import { ButtonTabs } from './ButtonTabs'

const meta = {
  title: 'Buttons/ButtonTabs',
  component: ButtonTabs,
} satisfies Meta<typeof ButtonTabs>

export default meta
type Story = StoryObj<typeof meta>

const stringTabs = ['Tab 1', 'Tab 2', 'Tab 3', 'Tab 4', 'Tab 5', 'Tab 6']

export const Strings: Story = {
  args: {
    items: stringTabs,
    selected: 'Tab 1',
    onClick: (item) => console.log(item),
  },
  argTypes: {
    selected: { options: stringTabs, control: { type: 'select' } },
  },
}

const objectTabs = [
  { value: 'tab1', description: 'Tab 1' },
  { value: 'tab2', description: 'Tab 2' },
  { value: 'tab3', description: 'Tab 3' },
]

export const Objects: Story = {
  args: {
    items: objectTabs,
    render: 'description',
    selected: objectTabs[0],
    onClick: (item) => console.log(item),
  },
}
