import type { Preview } from '@storybook/react-vite'
import React, { useEffect } from 'react'

// Los tokens. Sin este import todas las stories renderizan con `var()` sin
// resolver: el theme ya no lleva hex, así que el CSS es la única fuente de verdad.
import '../src/styles/index.css'


/** Aplica el modo al `<html>` del iframe de la story. */
const ColorSchemeDecorator = ({
  scheme,
  children,
}: {
  scheme: string
  children: React.ReactNode
}) => {
  useEffect(() => {
    const root = document.documentElement
    if (scheme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', scheme)
  }, [scheme])

  return <>{children}</>
}

const preview: Preview = {
  parameters: {
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
      /**
       * Las props obligatorias primero.
       *
       * El docgen las devuelve en el orden en que aparecen en la interfaz, que
       * suele arrancar por lo accesorio. Con esto lo que define al componente
       * queda arriba del panel.
       */
      sort: 'requiredFirst',
      /**
       * Fuera del panel lo que no se puede manipular con un control: handlers y
       * slots de `ReactNode`. Un control de texto sobre `onClick` no hace nada,
       * y sobre un slot lo reemplaza por un string — rompe la story.
       *
       * Cada story puede volver a incluir el suyo con `argTypes` si le sirve.
       */
      exclude: /^(on[A-Z].*|children|render|className|style|key|ref|as|asChild|tag|icon|iconStart|iconEnd|action|footer|brand|illustration)$/,
    },
  },
  /**
   * Toggle de modo en la toolbar. Es la forma más barata de que una regresión de
   * dark mode se vea al instante mientras se migra un componente, en vez de
   * aparecer en producción.
   */
  globalTypes: {
    colorScheme: {
      description: 'Modo de color',
      defaultValue: 'light',
      toolbar: {
        title: 'Modo',
        icon: 'contrast',
        items: [
          { value: 'light', icon: 'sun', title: 'Claro' },
          { value: 'dark', icon: 'moon', title: 'Oscuro' },
          { value: 'system', icon: 'browser', title: 'Sistema' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => (
      <ColorSchemeDecorator scheme={context.globals.colorScheme as string}>
        <Story />
      </ColorSchemeDecorator>
    ),
  ],
}

export default preview
