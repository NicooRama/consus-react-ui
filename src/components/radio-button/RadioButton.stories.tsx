import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioButton } from './RadioButton'

const meta = {
  title: 'RadioButton/RadioButton',
  component: RadioButton,
} satisfies Meta<typeof RadioButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    checked: false,
    children: 'Option',
    onCheck: () => console.log('checked'),
  },
}

export const Checked: Story = {
  args: {
    checked: true,
    children: 'Selected option',
    onCheck: () => console.log('checked'),
  },
}

/** Con marco: la píldora entera es el target, no solo el punto. */
export const Bordered: Story = {
  args: {
    variant: 'bordered',
    checked: false,
    children: 'Option',
    onCheck: () => console.log('checked'),
  },
}

export const BorderedChecked: Story = {
  args: {
    variant: 'bordered',
    checked: true,
    children: 'Selected option',
    onCheck: () => console.log('checked'),
  },
}

export const BorderedDisabled: Story = {
  args: {
    variant: 'bordered',
    checked: true,
    disabled: true,
    children: 'Unavailable option',
    onCheck: () => console.log('checked'),
  },
}
