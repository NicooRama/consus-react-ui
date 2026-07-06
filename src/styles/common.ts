import type { ConsusTheme } from './theme.interface'

/**
 * `@media` guard for mobile widths. Use inside a styled block:
 * ```ts
 * ${mobileMediaQuery} { width: 100%; }
 * ```
 *
 * `theme` is typed optional (with a sensible fallback) on purpose: styled-components v6
 * infers a `createGlobalStyle` component's props from its interpolation functions, so a
 * *required* `theme` here would force every `createGlobalStyle` that uses this helper to
 * demand a `theme` prop. At runtime the theme is always supplied by `ThemeProvider`.
 */
export const mobileMediaQuery = ({ theme }: { theme?: ConsusTheme }): string =>
  `@media (max-width: ${theme?.breakpoints.mobile.max ?? 768}px)`
