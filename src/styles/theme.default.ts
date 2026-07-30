import type { ConsusTheme } from './theme.interface'

/**
 * A complete, ready-to-use Consus theme. Consumers can use it as-is or spread it
 * as a base for their own brand. Typed with `satisfies` so any drift from the
 * `ConsusTheme` contract is a compile error here.
 */
export const consusTheme = {
  colors: {
    text: '#2b2f36',
    textButton: '#ffffff',
    calendarText: '#2b2f36',
    tag: '#eef1f6',
    body: '#f5f7fa',

    primary: {
      darkest: '#0b2e59',
      darken: '#123f7b',
      dark: '#1856a6',
      normal: '#1f6fd6',
      light: '#4f8fe0',
      lighten: '#8fb8ec',
      lightest: '#d6e5f8',
    },
    success: {
      darkest: '#0f3d24',
      darken: '#166534',
      dark: '#1c8043',
      normal: '#22a355',
      light: '#4fc07d',
      lighten: '#8fd8ab',
      lightest: '#d6f2e0',
    },
    info: {
      darkest: '#0b3a4a',
      darken: '#125266',
      dark: '#186f8a',
      normal: '#1f8db0',
      light: '#4fabc9',
      lighten: '#8fcfe2',
      lightest: '#d6eef5',
    },
    error: {
      darkest: '#5c1616',
      darken: '#7d1f1f',
      dark: '#a62828',
      normal: '#d63333',
      light: '#e06767',
      lighten: '#ec9f9f',
      lightest: '#f8dcdc',
    },
    warn: {
      darkest: '#5c3d0b',
      darken: '#7d5312',
      dark: '#a66e18',
      normal: '#d68e1f',
      light: '#e0a94f',
      lighten: '#ecc98f',
      lightest: '#f8ecd6',
    },

    gray: {
      white: '#ffffff',
      lightest: '#f5f7fa',
      lighten: '#eef1f6',
      light: '#dde2ea',
      normal: '#b7bfcc',
      dark: '#8a92a0',
      darken: '#5c6470',
      darkest: '#333941',
      black: '#1a1d21',
    },

    card: { background: '#ffffff' },

    breadcrumb: { iconColor: '#eef1f6' }, // gray.lighten

    sidebar: {
      background: { normal: '#123f7b', hover: '#1856a6', active: '#1f6fd6', pressed: '#0b2e59' },
      text: { normal: '#d6e5f8', hover: '#ffffff', active: '#ffffff' },
    },

    bar: {
      background: { hover: '#eef1f6', pressed: '#dde2ea' },
      text: { normal: '#5c6470', hover: '#2b2f36' },
    },

    typographic: { solid: '#2b2f36', fade: '#8a92a0' },

    inputs: { placeholder: '#b7bfcc', border: '#dde2ea', disabled: '#f5f7fa' },

    scrollbar: '#b7bfcc',
    disabled: '#f5f7fa',
    border: '#dde2ea',
    boxShadow: 'rgba(0, 0, 0, 0.12)',
  },

  font: {
    family: "'Roboto', system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif",
    size: { xxs: 10, xs: 12, sm: 14, md: 16, lg: 20, xlg: 24, xxlg: 32, xxxlg: 40 },
    weight: { bold: 700, semiBold: 600, regular: 400, light: 300 },
  },

  inputs: { borderRadius: 6 },

  /**
   * Field-control sizing, decoupled from `spacing`. `input`/`select` and
   * `button` carry their own per-size tokens. `paddingY` is intentionally
   * identical between `input` and `button` at each size, so a button and a
   * same-size input/select share the exact same outer height
   * (`fieldContentHeight + 2×paddingY + 2px` → sm 34px, md 42px, lg 50px).
   */
  fieldContentHeight: 16,
  input: {
    sizes: {
      sm: { paddingY: 8, paddingX: 8, fontSize: 12 },
      md: { paddingY: 12, paddingX: 12, fontSize: 14 },
      lg: { paddingY: 16, paddingX: 16, fontSize: 16 },
    },
  },
  button: {
    sizes: {
      sm: { paddingY: 8, paddingX: 8, fontSize: 12 },
      md: { paddingY: 12, paddingX: 8, fontSize: 14 },
      lg: { paddingY: 16, paddingX: 16, fontSize: 16 },
    },
  },

  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08)',
  transitionDuration: '0.2s',
  border: '1px solid #dde2ea',
  borderRadius: 6,

  spacing: { xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xlg: 24, x1: 32, x2: 48, x3: 64, x4: 96 },

  breakpoints: { mobile: { max: 768 } },
} satisfies ConsusTheme
