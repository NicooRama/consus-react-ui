import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

import { Text } from '../text/Text'
import { GuardedRoute } from './GuardedRoute'

const meta = {
  title: 'Commons/GuardedRoute',
  component: GuardedRoute,
} satisfies Meta<typeof GuardedRoute>

export default meta
type Story = StoryObj<typeof meta>

/** Guard passes: the protected children render. */
export const LoggedIn: Story = {
  args: {
    isLoggedIn: true,
    children: <Text>Protected content</Text>,
  },
  render: (args) => (
    <MemoryRouter initialEntries={['/']}>
      <GuardedRoute {...args} />
    </MemoryRouter>
  ),
}

/** Guard fails: navigates to `/ingresar`, which renders the login page. */
export const LoggedOut: Story = {
  args: {
    isLoggedIn: false,
    redirectTo: '/ingresar',
    children: <Text>Protected content</Text>,
  },
  render: (args) => (
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<GuardedRoute {...args} />} />
        <Route path="/ingresar" element={<Text>Login page</Text>} />
      </Routes>
    </MemoryRouter>
  ),
}
