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

/**
 * Per-size chrome tokens for a field control (`Input`, `Select`, `Button`),
 * fully decoupled from `spacing`.
 *
 * `paddingY` is the primary driver of a control's outer height, which is built
 * as `fieldContentHeight + 2×paddingY + 2px border`. Two same-size controls
 * therefore line up in height exactly when their `paddingY` agrees — which is
 * why the shipped theme uses identical `paddingY` values for `input` and
 * `button` at every size.
 */
export interface FieldSizeTokens {
  /** Vertical padding, in px. Drives the control's outer height. */
  paddingY: number
  /** Horizontal padding, in px. */
  paddingX: number
  /** Font size, in px. */
  fontSize: number
}

/** Per-size token map for a field control. */
export interface FieldSizes {
  sm: FieldSizeTokens
  md: FieldSizeTokens
  lg: FieldSizeTokens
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
    /**
     * Per-size padding + font tokens for `Input`/`Select`, decoupled from
     * `spacing`. When absent, components fall back to `spacing[size]`.
     */
    sizes?: FieldSizes
  }
  /** `Button` sizing tokens, decoupled from `spacing`. */
  button?: {
    /**
     * Per-size padding + font tokens for `Button`. `paddingY` is matched to
     * `input.sizes[size].paddingY` so a button lines up in height with a
     * same-size input. When absent, components fall back to `spacing`.
     */
    sizes?: FieldSizes
  }
  /**
   * Shared content line-box height (px) for field controls. The outer height of
   * an `Input`/`Select`/`Button` is `fieldContentHeight + 2×paddingY + 2px`.
   * Keeping it shared is what lets same-size controls match in height.
   */
  fieldContentHeight: number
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

export type FieldControlSize = keyof FieldSizes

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
