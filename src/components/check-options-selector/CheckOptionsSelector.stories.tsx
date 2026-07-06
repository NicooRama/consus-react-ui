import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckOptionsSelector } from './CheckOptionsSelector'

const stringOptions = ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5']

const meta = {
  title: 'Commons/CheckOptionsSelector',
  component: CheckOptionsSelector,
} satisfies Meta<typeof CheckOptionsSelector<string>>

export default meta
type Story = StoryObj<typeof meta>

export const Strings: Story = {
  args: {
    options: stringOptions,
    onChange: (selecteds) => console.log(selecteds),
  },
  argTypes: {
    selecteds: {
      options: stringOptions,
      control: { type: 'multi-select' },
    },
  },
}

interface OptionObject {
  value: string
  description: string
}

const objectOptions: OptionObject[] = [
  { value: 'option1', description: 'Option 1' },
  { value: 'option2', description: 'Option 2' },
  { value: 'option3', description: 'Option 3' },
  { value: 'option4', description: 'Option 4' },
  { value: 'option5', description: 'Option 5' },
]

export const Objects: StoryObj<typeof CheckOptionsSelector<OptionObject>> = {
  args: {
    options: objectOptions,
    render: 'description',
    onChange: (selecteds) => console.log(selecteds),
  },
}
