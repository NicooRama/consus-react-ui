import type { Meta, StoryObj } from '@storybook/react-vite'

import { Stepper } from './Stepper'

const meta = {
  title: 'Commons/Stepper',
  component: Stepper,
  tags: ['autodocs'],
} satisfies Meta<typeof Stepper>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {
  args: {
    steps: [
      { id: '1', title: 'Paso 1', status: 'completed' },
      { id: '2', title: 'Paso 2', status: 'actual' },
      { id: '3', title: 'Paso 3', status: 'uncompleted' },
    ],
    activeStep: 2,
    onClick: () => {},
  },
}
