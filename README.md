# @consus/react-ui

Modern rebuild of the Consus React component library. Same public API as `@consus/react-ui`
(drop-in replacement), rebuilt on the current stack with **first-class IDE autocomplete** as a
primary goal.

Built with **React 19 (18+ compatible)**, **styled-components v6**, **Vite (library mode)**,
**Vitest** and **Storybook 10**.

---

## Why this rebuild

The legacy library shipped types, but three things quietly broke editor autocomplete:

| Legacy problem | Effect | Fix here |
| --- | --- | --- |
| No `DefaultTheme` augmentation | `theme` inside styled components was `any`; `<ThemeProvider>` unchecked | [`styles/styled.d.ts`](src/styles/styled.d.ts) makes `DefaultTheme` = `ConsusTheme` |
| `[props: string]: any` on prop interfaces | Every component's props collapsed to `any` in the editor | Props extend the real DOM element type (`ComponentPropsWithoutRef<'button'>`) |
| `React.FC` + loose `: any` everywhere | Weak inference, wrong children types | Explicit typed props + `forwardRef`; no `any` in the public surface |
| `moduleResolution: "node"` + styled-components v5 | `package.json#exports` ignored, weaker types | `moduleResolution: "Bundler"`, styled-components v6 |

The result: hover, go-to-definition, prop autocomplete and theme-token autocomplete all work in
VS Code / WebStorm and for AI assistants, out of the box.

---

## Install

```bash
npm install @consus/react-ui
npm install react react-dom styled-components   # peers
```

## Usage

```tsx
import { ThemeProvider } from 'styled-components'
import { Button, Card, Text, Spacing, ConsusGlobalStyles, consusTheme } from '@consus/react-ui'

export const App = () => (
  <ThemeProvider theme={consusTheme}>
    <ConsusGlobalStyles />
    <Card>
      <Text size="lg">Hello Consus</Text>
      <Spacing spacing="sm" />
      <Button color="primary.normal" onClick={() => alert('clicked')}>
        Click me
      </Button>
    </Card>
  </ThemeProvider>
)
```

`consusTheme` is a ready-made theme. Provide your own object satisfying `ConsusTheme` to rebrand —
it is fully type-checked, and colour props like `Button`'s `color` autocomplete the dot-path tokens
(`primary.normal`, `gray.darken`, …).

---

## Scripts

```bash
npm run storybook     # component catalog at :6006
npm test              # Vitest
npm run typecheck     # tsc --noEmit
npm run build         # type-check + Vite library build (dist/)
```

---

## Migration status

**The full library is migrated.** ~135 component source files across 88 Storybook stories and
13 tests, all under strict TypeScript (`tsc --noEmit` clean) and building to ESM + CJS + `.d.ts` +
a bundled `consus-ui.css`.

Every public symbol from `@consus/react-ui` is re-exported from `src/index.ts` with the **same name
and prop shape** (drop-in), now correctly typed. Third-party integrations were moved to current
majors: `react-datepicker` v9 (+ `date-fns`), `@tanstack/react-table` v8 (the legacy `react-table`
v7 usage in the backoffice tables was ported), `react-tiny-popover` v8, `react-toastify` v11,
`react-tooltip` v6, and `react-router-dom` v6/v7 (v5 `useHistory`/`Redirect`/`<Route>` APIs rewritten).

### Not migrated / follow-ups

- **`RichInput`** was rebuilt on **Lexical** (the legacy `draft-js` build was abandoned and
  React-19-incompatible). Same public API (`onChange(html)`, `initialValue`, `containerClassName`,
  plus an optional `placeholder`) and the same toolbar (headings, quote, ordered/unordered lists,
  code block, bold/italic/underline). HTML in/out via `@lexical/html`.
- **`palette-chooser`** and the standalone **`scrollbar`** global styles were internal/dev helpers
  and are not part of the public API (the scrollbar *mixins* are exported from `styles/css.utils`).
- A few components inline a dependency that was migrated in parallel (e.g. `ResultMessage` inlines
  the `FormFrame` layout; `ConfirmationPopoverButton` uses a disabled state instead of the
  `LoaderWrapper` spinner). These are functionally correct; a later cleanup pass can dedupe them to
  import the shared component.

### The pattern for new components

1. Props `interface` extends the underlying element (`ComponentPropsWithoutRef<'…'>`), never uses
   an `[key: string]: any` index signature.
2. Styling-only props are **transient** (`$foo`) or filtered with
   `styled(...).withConfig({ shouldForwardProp })`, so nothing invalid leaks to the DOM.
3. Components that render a DOM node use `forwardRef`.
4. Read the theme directly (`({ theme }) => theme.colors.primary.normal`) — it's fully typed.
5. Re-export the component **and its prop types** from `src/index.ts`.
