# Consus (@consus/react-ui) — how to build with it

UI copy is **Spanish (es-AR)**. The brand color is **orange** (`--consus-brand-*`); intents are `brand | neutral | success | warning | danger | info`.

## Setup and wrapping
- No provider is required: styles and tokens come from `styles.css`. Components read CSS custom properties, not a JS theme.
- **Theme:** light by default. Force a mode with `data-theme="light"` or `data-theme="dark"` on `<html>`. With no attribute, the OS preference applies (dark included), so set `data-theme="light"` when you want a predictable look.
- **Router:** anything that renders links (`Breadcrumb`, `AppSidebar`, `NewEntityCard`, `ButtonsPanel`, `GuardedRoute`) needs a router context. Wrap the screen in the `MemoryRouter` from this same bundle (`ConsusUI.MemoryRouter`), never a separate react-router copy, or they crash with `useContext(...) is null`.

## Styling idiom: tokens, then props
- Components are styled through props. Don't add classes to change their look. Common props: `intent`, `variant` (`solid | outline | ghost | link` on `Button`; `soft | solid | outline` on `Badge`), and `size` (`sm | md | lg` on controls; `xxs`…`xxxlg` on `Text`/`Heading`).
- For your own layout glue, use inline styles or CSS with `var(--consus-*)` tokens. **Don't assume Tailwind utility classes exist**: the stylesheet only contains the utilities the library itself uses.
- Token families (Tier 2, theme-aware):
  - Surfaces: `--consus-bg-canvas`, `--consus-bg-surface`, `--consus-bg-surface-sunken`, `--consus-bg-inverse`
  - Text: `--consus-fg-default`, `--consus-fg-muted`, `--consus-fg-subtle`, `--consus-fg-on-solid`
  - Borders: `--consus-border-default`, `--consus-border-muted`, `--consus-border-strong`
  - Intent colors: `--consus-bg-<intent>-solid`, `--consus-bg-<intent>-soft`, `--consus-fg-<intent>`, `--consus-border-<intent>`
  - Spacing: `--consus-space-0..10` (0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96 px)
  - Radius: `--consus-radius-sm|md|lg|xl|full`
  - Shadows: `--consus-shadow-0..4`
  - Type: `--consus-text-xxs..xxxlg` (fluid), `--consus-weight-regular|semibold|bold`, `--consus-font-sans` (Roboto)
- Page background is `--consus-bg-canvas` (light gray). Cards (`Card`) sit on it as `--consus-bg-surface` (white).

## Where the truth lives
- `styles.css` and its imports (`_ds_bundle.css`) hold every token and component style. Read it before styling.
- Each component's `components/<group>/<Name>/<Name>.prompt.md` and `.d.ts` give its exact props.
- `guidelines/`: the design-system strategy, tokens, atoms, patterns and theming docs, in Spanish.

## Composition
- Page shell: `PageContainer` → `PageHeaderBar` (sticky header with title and filters) → content → `StickyActionBar` when there is a primary action.
- Lists and grids: `AutoGrid` (`minItemWidth`, `gap`) for card grids; `EmptyState` when empty.
- Text: always `Heading` / `Text` with `size`, `weight` and `intent`, not raw `<h1>`/`<p>` styling.
- Icons: `<Icon icon={icons.check} />` (`icons` is exported from the bundle).

```jsx
const { PageContainer, PageHeaderBar, AutoGrid, Card, Heading, Text, Badge, Button } = window.ConsusUI;

<PageContainer>
  <PageHeaderBar>
    <Heading level={1} size="lg">Comparador</Heading>
  </PageHeaderBar>
  <AutoGrid minItemWidth={280} gap="md">
    <Card padding="md">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--consus-space-3)' }}>
        <Text weight="semiBold">Café La Virginia 170 g</Text>
        <Badge intent="success" size="xs" shape="rounded" bordered>−18%</Badge>
      </div>
      <Text size="xs" style={{ color: 'var(--consus-fg-muted)' }}>Mejor precio en Coto</Text>
      <Button intent="brand" size="sm">Agregar</Button>
    </Card>
  </AutoGrid>
</PageContainer>
```
