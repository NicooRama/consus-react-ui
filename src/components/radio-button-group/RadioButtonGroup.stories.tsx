import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioButtonGroup } from './RadioButtonGroup'

const options = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']

const meta = {
  title: 'RadioButton/RadioButtonGroup',
  component: RadioButtonGroup,
} satisfies Meta<typeof RadioButtonGroup<string>>

export default meta
type Story = StoryObj<typeof meta>

const selectedControl = {
  selected: {
    options,
    control: { type: 'select' as const },
  },
}

/** Default del grupo: cada opción va enmarcada. */
export const Primary: Story = {
  args: {
    options,
    selected: 'Item 1',
    onCheck: (option) => console.log(`Checked: ${option}`),
  },
  argTypes: selectedControl,
}

/** Sin marcos: los radios quedan sueltos, como en un formulario denso. */
export const Plain: Story = {
  args: {
    options,
    variant: 'plain',
    selected: 'Item 1',
    onCheck: (option) => console.log(`Checked: ${option}`),
  },
  argTypes: selectedControl,
}

export const BorderedDisabled: Story = {
  args: {
    options,
    variant: 'bordered',
    disabled: true,
    selected: 'Item 1',
    onCheck: (option) => console.log(`Checked: ${option}`),
  },
  argTypes: selectedControl,
}
