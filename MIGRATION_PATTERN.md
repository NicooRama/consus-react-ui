# Migration pattern — rebuilding `@consus/react-ui` (legacy) → `@consus/react-ui` (modern)

You are porting components from the LEGACY library at
`F:\Proyectos\consus-react-ui\src` into the MODERN library at `F:\Proyectos\consus-ui\src`.

**Goal:** drop-in replacement (same export names + prop names) but with correct, strict types so
IDE autocomplete works. Keep styled-components. Port behavior faithfully — do not redesign.

---

## Hard rules (these are the whole point of the rebuild)

1. **No `[key: string]: any` / `[props: string]: any` index signatures.** Instead extend the real
   element props: `interface FooProps extends ComponentPropsWithoutRef<'div'> { … }`. When a custom
   prop name collides with a native one (commonly `color`), use
   `Omit<ComponentPropsWithoutRef<'button'>, 'color'>`.
2. **No `React.FC`.** For a component whose root is a DOM element, use `forwardRef`:
   ```tsx
   export const Foo = forwardRef<HTMLDivElement, FooProps>(function Foo({ ... }, ref) { ... })
   ```
   For components that don't forward a DOM node, a plain typed function is fine.
3. **No `: any` in the public prop types.** Where the legacy code used `any[]` / `item: any` /
   `render?: any`, make the component **generic** (`<T,>`) or use `unknown` + `ConsusRender<T>`.
4. **Styling-only props must never leak to the DOM.** Use transient props (`$foo`) on the styled
   component, OR `styled('div').withConfig({ shouldForwardProp: (p) => !STYLE_PROPS.has(p) })`.
   Anything not a valid HTML attribute (e.g. `variant`, `active`, `spanGridColumn`) must be filtered.
5. **Read the theme directly and typed.** `({ theme }) => theme.colors.primary.normal` — it is fully
   typed (the `DefaultTheme` augmentation lives in `styles/theme.interface.ts`). For a dynamic
   `ThemeColorIndex` value, use `resolveColor(theme, token)` (NOT the legacy `getIn`).
6. **Export the props interface** for every component (`export interface FooProps`).
7. **Keep the SAME public export name and prop names** as the legacy component. Prop *types* may be
   tightened. Default values must match the legacy behavior.

## Replacements (legacy → modern)

- `getIn(theme.colors, color)` → `resolveColor(theme, color)` (from `utils/theme.utils`).
- `import ... from '@consus/js-utils'` → **inline the helper**. Do NOT depend on `@consus/js-utils`.
  Common ones: `normalizeDisplay(render)` = returns `(item) => typeof render==='function' ? render(item) : render ? item[render] : item`; `isLastElement(arr, i)` = `i === arr.length - 1`.
- `keycode` → native `event.key` (`'ArrowDown'`, `'ArrowUp'`, `'Enter'`, `'Tab'`, `'Escape'`).
- `styled-components` v5 → v6. Use typed `.attrs({ ... } as const)`; use transient `$props`.
- `react-router-dom` is **v7** here. Use `Link`, `NavLink`, `useLocation`, `useNavigate`,
  `<Navigate>`. The v5 APIs `useHistory`, `Redirect`, and `<Route>` render/component props are GONE.
  - `useHistory().push(x)` → `const navigate = useNavigate(); navigate(x)`
  - `<Redirect to={x} />` → `<Navigate to={x} replace />`

## Foundation you can import (already built — do not modify these files)

```ts
// Theme (augmented — theme is fully typed inside styled blocks)
import type { ConsusTheme, ThemeColorIndex, FontSize, ColorScale } from '../../styles/theme.interface'
import { consusTheme } from '../../styles/theme.default'            // a full sample theme
import { resolveColor, getIn } from '../../utils/theme.utils'
import { mobileMediaQuery } from '../../styles/common'
import { cssHorizontalScroll, cssScrollBar, discreetScrollBar, swiperScrollBar } from '../../styles/css.utils'

// Shared types
import type { Spacing, Size, Weight, ConsusRender, ComparatorFn } from '../../utils/types'

// CSS mixin system
import type { CommonStyleProps, ContainerStyleProps } from '../../styles/css/css.interface'
import { commonCss, containerCss } from '../../styles/css/common.css'
import { parseColor, parseFontSize, parseFontWeight, makeGridLines } from '../../styles/css/css.utils'
import { parseMeasure } from '../../styles/css/parseMeasure'

// Hooks
import { useToggle } from '../../hooks/useToggle'
import { useDebounce } from '../../hooks/useDebounce'
import { useLoadingState } from '../../hooks/useLoadingState'

// Already-migrated components (import these; do NOT re-create them)
import { Button, type ButtonProps, type ButtonVariant } from '../button/Button'
import { ButtonWrapper } from '../button-wrapper/ButtonWrapper'
import { Card } from '../card/Card'
import { Spacing } from '../spacing/Spacing'
import { Text } from '../text/Text'
import { Icon, icons, type IconInterface } from '../icon/Icon'   // (icons/IconIndex from '../icon/icons')
import { fontAwesomeToIcon } from '../icon/icon.utils'
import { IconButton, type IconButtonProps, type CustomIconButtonProps } from '../icon-button/IconButton'
import { ToggleButton } from '../icon-button/ToggleButton'
import { Input } from '../input/Input'
import { Select } from '../select/Select'
```

## Theme reference (what exists on `theme`)

- `theme.colors`: `text, textButton, calendarText, tag, body, border, scrollbar, disabled, boxShadow`;
  scales `primary|success|info|error|warn` each `{ darkest, darken, dark, normal, light, lighten, lightest }`;
  `gray` `{ white, lightest, lighten, light, normal, dark, darken, darkest, black }`;
  `card.background`; `sidebar.background.{normal,hover,active,pressed}`, `sidebar.text.{normal,hover,active}`;
  `bar.background.{hover,pressed}`, `bar.text.{normal,hover}`; `typographic.{solid,fade}`;
  `inputs.{placeholder,border,disabled}`. Optional: `theme.input?.{textColor,border,borderFocus,borderError,helper,bg,placeholder,disabled,radius}`.
- `theme.font.size`: `xxs xs sm md lg xlg xxlg xxxlg` (numbers). `theme.font.weight`: `bold semiBold regular light`.
- `theme.spacing`: `xxs xs sm md lg xlg x1 x2 x3 x4`. `theme.borderRadius`, `theme.border`, `theme.boxShadow`,
  `theme.transitionDuration`, `theme.inputs.borderRadius`, `theme.breakpoints.mobile.max`.

`ThemeColorIndex` is the dot-path union (e.g. `'primary.normal'`, `'gray.darken'`, `'error.light'`).

## Stories & tests

- Add `<Component>.stories.tsx` (CSF3):
  ```tsx
  import type { Meta, StoryObj } from '@storybook/react-vite'
  import { Foo } from './Foo'
  const meta = { title: 'Category/Foo', component: Foo } satisfies Meta<typeof Foo>
  export default meta
  type Story = StoryObj<typeof meta>
  export const Default: Story = { args: { /* required args */ } }
  ```
  The Storybook preview already wraps every story in `<ThemeProvider theme={consusTheme}>`.
  If a component needs a router, wrap the story's `render` in `<MemoryRouter>` from `react-router-dom`.
- Tests are optional in this pass EXCEPT where noted. If you add one, use `vitest` + `@testing-library/react`
  and wrap in `<ThemeProvider theme={consusTheme}>` (import `consusTheme` from `../../styles/theme.default`).

## Scope discipline

- ONLY create files inside the component directories you were assigned.
- Do NOT edit `src/index.ts`, `package.json`, `vite.config.ts`, `tsconfig*.json`, or anything under
  `src/styles/`, `src/utils/`, `src/hooks/`, or already-migrated component folders. The orchestrator
  wires up the barrel exports.
- Match the legacy directory/file names (kebab-case dirs, PascalCase component files) so the
  orchestrator can find them.
- When unsure about a legacy behavior, read the legacy source and port it faithfully rather than inventing.
