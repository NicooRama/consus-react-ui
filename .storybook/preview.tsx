import type { Preview } from '@storybook/react-vite'
import React from 'react'
import { ThemeProvider } from 'styled-components'

import { ConsusGlobalStyles } from '../src/styles/ConsusGlobalStyles'
import { consusTheme } from '../src/styles/theme.default'

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
  },
  decorators: [
    (Story) => (
      <ThemeProvider theme={consusTheme}>
        <ConsusGlobalStyles />
        <Story />
      </ThemeProvider>
    ),
  ],
}

export default preview
