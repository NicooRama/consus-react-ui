import {testTheme} from "../src/components/test.utils";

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


import { addDecorator } from '@storybook/react';
import { withThemes } from '@react-theming/storybook-addon';
import {ThemeProvider} from "@emotion/react";

// pass ThemeProvider and array of your themes to decorator
addDecorator(withThemes(ThemeProvider, [testTheme]));
