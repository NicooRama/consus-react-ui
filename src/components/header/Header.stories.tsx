import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { Header } from './Header'

const meta = {
  title: 'Commons/Header',
  component: Header,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof Header>

export default meta
type Story = StoryObj<typeof meta>

const centerButtonsArg = [
  { id: 'page1', link: '/', label: 'Page1' },
  { id: 'page2', link: '/', label: 'Page2' },
  { id: 'page3', link: '/', label: 'Page3' },
  { id: 'page4', link: '/', label: 'Page4' },
  { id: 'page5', link: '/', label: 'Page5' },
  { id: 'page6', link: '/', label: 'Page6' },
]

export const Primary: Story = {
  args: {
    appName: 'React UI',
    centerButtons: centerButtonsArg,
    rightButtons: [
      { id: 'button1', link: '/', label: 'Button1' },
      { id: 'button2', link: '/', label: 'Button2' },
      { id: 'button3', link: '/', label: 'Button3' },
      { id: 'button4', link: '/', label: 'Button4' },
    ],
  },
  argTypes: {
    active: {
      options: [...centerButtonsArg.map((x) => x.id), 'Nothing...'],
      control: { type: 'select' },
    },
  },
}
