# Badge Component Spec

## Overview

A small, pill-shaped label used to convey status, category, or tag information.
Variant-driven: each variant pulls its background, border, and text color from
the same family in the theme palette.

**Not** a Button, Chip with a delete icon, or interactive Tag — those are
separate components.

---

## Props API

| Prop          | Type                                                  | Default     | Description                                                            |
|---------------|-------------------------------------------------------|-------------|------------------------------------------------------------------------|
| `children`    | `ReactNode`                                           | —           | Badge contents. Typically a short string or number                     |
| `variant`     | `'primary' \| 'success' \| 'error' \| 'warning' \| 'info'` | `'primary'` | Visual treatment. Drives background, border, and text color            |
| `data-testid` | `string`                                              | —           | Test selector hook                                                     |

---

## Variants

| Variant     | Theme key   | Use case                                                  |
|-------------|-------------|-----------------------------------------------------------|
| `primary`   | `primary`   | Default / brand-flavored label                            |
| `success`   | `success`   | Positive state (active, completed, paid)                  |
| `error`     | `error`     | Negative state (failed, rejected, overdue)                |
| `warning`   | `warn`      | Cautionary state (pending review, expiring soon)          |
| `info`      | `info`      | Neutral informational tag                                 |

Note: `warning` resolves to `theme.colors.warn` via the internal
`variantToThemeKey` map. The public API uses `warning` for clarity; the theme
token stays `warn` for back-compat.

---

## Anatomy

```
<div class="badge-root">       // pill wrapper, fit-content width
  <Text>{children}</Text>      // semiBold, xs size, variant-tinted color
</div>
```

---

## Visual Tokens

For each variant, the three colors come from the same family in
`theme.colors[<themeKey>]`:

| Slot              | Token                       | Role                              |
|-------------------|-----------------------------|-----------------------------------|
| Background        | `<themeKey>.lightest`       | Pill fill                         |
| Border            | `<themeKey>.light`          | 1px solid outline                 |
| Text color        | `<themeKey>.darken`         | Label text                        |
| Border radius     | `theme.borderRadius`        | Rounded corners                   |
| Padding           | `4px 8px`                   | Vertical, horizontal              |
| Text size         | `xs`                        | Font size                         |
| Text weight       | `semiBold`                  | Font weight                       |

Width is `fit-content` — the badge hugs its contents and never stretches to
fill its parent.

---

## Behavior

- Purely presentational. No interaction state, hover, or focus styles.
- Not interactive. If you need a clickable label, wrap the badge in a button
  or use a different component.
- No size variants — one canonical size keeps badges visually consistent
  across the app.
- No icon slot in v1. Compose icons in `children` if needed.

### Accessibility

- Contributes its text content to the accessible name of its parent. Use
  meaningful labels (`"Active"`, not `"●"`).
- No ARIA role added by default — it's a `<div>`. If the badge conveys
  status that is not otherwise communicated, the consumer should add
  `role="status"` (or wrap in an element with it) at the container level.
- Color is reinforced with text. Never rely on variant color alone to
  convey meaning.

---

## Examples

```tsx
// Default
<Badge>New</Badge>

// Status indicators
<Badge variant="success">Active</Badge>
<Badge variant="error">Failed</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="info">Beta</Badge>

// In a row of metadata
<Row>
  <Badge variant="success">Paid</Badge>
  <Badge variant="info">Subscription</Badge>
</Row>

// Numeric counter
<Badge variant="error">{unreadCount}</Badge>
```

---

## Out of Scope

- Clickable / dismissible badge (use a Chip or Button)
- Icon-only or icon + text composition (compose via `children` for now)
- Outline-only or solid-only color variants
- Size variants (`sm` / `md` / `lg`)
- Custom color / border / textColor overrides — use a `variant` instead
