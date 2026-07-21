/**
 * The Consus theme contract.
 *
 * Every styled component in this library reads its values off `theme`. The
 * `declare module 'styled-components'` block at the bottom of this file augments
 * styled-components' `DefaultTheme` with this interface, so `theme` is fully typed
 * inside every `styled` block and `<ThemeProvider theme={...}>` is type-checked
 * against it — that is what powers IDE autocomplete for consumers.
 */

/** A colour "scale" with the seven shades used across the library. */
export interface ColorScale {
  darkest: string
  darken: string
  dark: string
  normal: string
  light: string
  lighten: string
  lightest: string
}

export interface ConsusColors {
  text: string
  textButton: string
  calendarText: string
  tag: string
  body: string

  primary: ColorScale
  success: ColorScale
  info: ColorScale
  error: ColorScale
  warn: ColorScale

  gray: {
    white: string
    lightest: string
    lighten: string
    light: string
    normal: string
    dark: string
    darken: string
    darkest: string
    black: string
  }

  card: {
    background: string
  }

  breadcrumb: {
    iconColor: string
  }

  sidebar: {
    background: {
      normal: string
      hover: string
      active: string
      pressed: string
    }
    text: {
      normal: string
      hover: string
      active: string
    }
  }

  bar: {
    background: {
      hover: string
      pressed: string
    }
    text: {
      normal: string
      hover: string
    }
  }

  typographic: {
    solid: string
    fade: string
  }

  inputs: {
    placeholder: string
    border: string
    disabled: string
  }

  scrollbar: string
  disabled: string
  border: string
  boxShadow: string
}

export interface ConsusTheme {
  colors: ConsusColors
  font: {
    /** CSS `font-family` applied globally by `ConsusGlobalStyles` and inherited by all components. */
    family: string
    size: {
      xxs: number
      xs: number
      sm: number
      md: number
      lg: number
      xlg: number
      xxlg: number
      xxxlg: number
    }
    weight: {
      bold: number
      semiBold: number
      regular: number
      light: number
    }
  }
  inputs: {
    borderRadius: number
  }
  /**
   * Optional per-input token overrides. When omitted, components fall back to
   * sensible values derived from `colors`. Present for forward-compatibility with
   * themes that want finer control over input chrome.
   */
  input?: {
    textColor?: string
    border?: string
    borderFocus?: string
    borderError?: string
    helper?: string
    bg?: string
    placeholder?: string
    disabled?: string
    radius?: number
  }
  boxShadow: string
  transitionDuration: string
  border: string
  borderRadius: number
  spacing: {
    xxs: number
    xs: number
    sm: number
    md: number
    lg: number
    xlg: number
    x1: number
    x2: number
    x3: number
    x4: number
  }
  breakpoints: {
    mobile: {
      max: number
    }
  }
}

/** Dot-path addresses into `theme.colors`, e.g. `"primary.normal"`, `"gray.darken"`. */
export type ThemeColorIndex =
  | 'text'
  | 'textButton'
  | 'calendarText'
  | 'tag'
  | 'body'
  | 'border'
  | 'scrollbar'
  | 'disabled'
  | 'boxShadow'
  | `gray.${keyof ConsusColors['gray']}`
  | `primary.${keyof ColorScale}`
  | `success.${keyof ColorScale}`
  | `info.${keyof ColorScale}`
  | `error.${keyof ColorScale}`
  | `warn.${keyof ColorScale}`
  | 'typographic.solid'
  | 'typographic.fade'
  | 'card.background'
  | `breadcrumb.${keyof ConsusColors['breadcrumb']}`
  | `sidebar.background.${keyof ConsusColors['sidebar']['background']}`
  | `sidebar.text.${keyof ConsusColors['sidebar']['text']}`
  | `bar.background.${keyof ConsusColors['bar']['background']}`
  | `bar.text.${keyof ConsusColors['bar']['text']}`
  | `inputs.${keyof ConsusColors['inputs']}`

export type FontSize = keyof ConsusTheme['font']['size']

/**
 * Module augmentation — the single most important declaration for editor support.
 *
 * With this, styled-components' `DefaultTheme` *is* the Consus theme, so:
 *   - `({ theme }) => theme.` autocompletes inside every styled block, and
 *   - `<ThemeProvider theme={...}>` is type-checked against `ConsusTheme`.
 *
 * The legacy library never did this, which is why `theme` resolved to `any`.
 * It lives here (rather than in a standalone `.d.ts`) so that re-exporting the
 * theme types from `index.ts` guarantees this file — and therefore the
 * augmentation — is part of every consumer's type graph.
 */
declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends ConsusTheme {}
}
