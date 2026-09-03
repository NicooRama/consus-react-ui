import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },

  /**
   * Controles inferidos desde los tipos de TypeScript.
   *
   * El default de `@storybook/react-vite` es `react-docgen`, que lee el JS
   * resultante y NO resuelve uniones de tipos. Por eso `intent`, `variant` y
   * `size` aparecían como campos de texto libre en vez de selects: la
   * información de que son uniones cerradas solo existe en los tipos.
   *
   * `react-docgen-typescript` usa el compilador, así que cada unión se
   * convierte en un select con sus opciones reales — y se mantiene sincronizado
   * solo cuando el tipo cambia.
   */
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      /**
       * Solo las props propias del componente.
       *
       * Casi todas las interfaces extienden `ComponentPropsWithoutRef<'div'>`,
       * que aporta ~300 atributos del DOM. Sin este filtro el panel de controles
       * queda enterrado bajo `onAnimationStartCapture` y compañía, y la prop que
       * te importa es imposible de encontrar.
       */
      propFilter: (prop) => !/node_modules/.test(prop.parent?.fileName ?? ''),
    },
  },
}

export default config
