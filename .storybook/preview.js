import {testTheme} from "../src/components/test.utils";
import { addDecorator } from '@storybook/react';
import { withThemes } from '@react-theming/storybook-addon';
import {ThemeProvider} from "@emotion/react";
import {ConsusGlobalStyles} from "../src/components/global-styles/ConsusGlobalStyles";
/** @jsxImportSource @emotion/react */

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
      text: /children$/i,
      func: /^on.*/,
    },
  },
}

// pass ThemeProvider and array of your themes to decorator
addDecorator(withThemes(ThemeProvider, [testTheme]));
addDecorator(    (Story) => (
    <div>
      <ThemeProvider theme={testTheme}>
        <ConsusGlobalStyles />
      </ThemeProvider>
      <Story />
    </div>
),)
