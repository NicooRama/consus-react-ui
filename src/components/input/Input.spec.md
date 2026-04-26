# Input Component Spec

## Overview

A text input field for collecting user data. Supports labels, helper text,
error states, icons, and different sizes. Base building block for forms.

**Not** a Select, Textarea, or rich editor — those are separate components.

---

## Props API

| Prop           | Type                              | Default  | Description                                                                    |
|----------------|-----------------------------------|----------|--------------------------------------------------------------------------------|
| `value`        | `string`                          | —        | Controlled value. If provided, `onChange` is required                          |
| `defaultValue` | `string`                          | —        | Initial value for uncontrolled mode. Do not use with `value`                   |
| `onChange`     | `(e: ChangeEvent) => void`        | —        | Change handler. Required when `value` is provided                              |
| `label`        | `string`                          | —        | Label text above the input                                                     |
| `placeholder`  | `string`                          | —        | Placeholder text                                                               |
| `helperText`   | `string`                          | —        | Subtext below the input                                                        |
| `errorText`    | `string`                          | —        | Replaces helperText when in error                                              |
| `disabled`     | `boolean`                         | `false`  | Disables interaction                                                           |
| `size`         | `'sm' \| 'md' \| 'lg'`           | `'md'`   | Controls height and font size                                                  |
| `leftIcon`     | `ReactNode`                       | —        | Icon rendered inside, left side                                                |
| `rightIcon`    | `ReactNode`                       | —        | Icon rendered inside, right side                                               |
| `type`         | `'text' \| 'email' \| 'password'` | `'text'` | Native input type                                                              |
| `required`     | `boolean`                         | `false`  | Marks field as required                                                        |
| `id`           | `string`                          | auto-gen | Links label to input via htmlFor                                               |
| `mask`         | `string \| MaskFn`                | —        | Pattern applied as the user types. See **Masking** section below               |
| `format`       | `(value: string) => string`       | —        | Transforms the display value on blur. Does not affect the raw `onChange` value |
| `rawValue`     | `boolean`                         | `false`  | When `true`, `onChange` emits the unmasked raw value instead of the masked display value |
---

## Variants & States

- **Default** — idle, no interaction
- **Focus** — active ring/border, triggered on focus
- **Filled** — has a value, may change border color
- **Disabled** — muted colors, no pointer events
- **Error** — red border + icon, errorText replaces helperText
- **Success** — green border (optional, only if design system uses it)
- **With left icon** — input padding-left adjusted
- **With right icon** — input padding-right adjusted
- **Sizes**: xs, sm, md, lg

---

## Anatomy

```
<div className="input-root">               // wrapper, controls width
  <label className="input-label" />        // optional, linked via htmlFor
  <div className="input-wrapper">          // border, background, icons
    <span className="input-left-icon" />   // optional
    <input className="input-field" />      // native input
    <span className="input-right-icon" />  // optional
  </div>
  <span className="input-helper-text" />   // helper or error text
</div>
```

---

## Behavior

- Label clicks focus the input (via `htmlFor` / `id` link)
- `errorText` prop activates error state automatically (no separate `isError` prop needed)
- When `disabled`, the wrapper also gets `aria-disabled` and pointer-events: none
- `required` adds an asterisk `*` to the label visually and `aria-required` to the input
- Autogenerate `id` if not provided (use `useId()` hook)
- Does NOT manage its own value (always controlled); uncontrolled use is out of scope

### Masking

Masks are applied **on every keystroke** using a pattern string or a custom function.

**Pattern string tokens:**

| Token | Accepts            |
|-------|--------------------|
| `#`   | Digit (0–9)        |
| `A`   | Letter (a–z, A–Z)  |
| `*`   | Any character      |

Non-token characters in the pattern (e.g. spaces, dashes, parentheses) are inserted automatically and are **not deletable** — the cursor skips over them.

**Behavior rules:**
- Characters that don't match the expected token are silently rejected
- Backspace removes the last user-entered character (not the auto-inserted literals)
- `placeholder` is automatically derived from the mask pattern if not provided (e.g. `(##) ####-####` → `(  )     -    `)
- `mask` is incompatible with `type="password"`; a console warning is logged if both are set

**rawValue:**
- By default, `onChange` emits the **masked display value** (e.g. `"(11) 9999-8888"`)
- When `rawValue={true}`, `onChange` emits only the user-typed characters stripped of mask literals (e.g. `"11999988888"`)

### Formatting

`format` is a function called **on blur** that transforms the display value. It does not affect:
- The value emitted by `onChange`
- The raw value stored internally

Typical uses: uppercasing, adding trailing zeros, trimming whitespace, inserting separators.

If both `mask` and `format` are provided, `format` runs after the mask is applied on blur.

### Accessibility

- `<label>` always rendered when `label` prop is present
- `aria-describedby` links input to helperText/errorText element
- `aria-invalid="true"` when errorText is set
- Focus ring must meet WCAG 3:1 contrast ratio
- When a mask is active, aria-label or helperText should describe the expected format to screen reader users (consumer responsibility)

---

## Design Tokens

Use theme variables

| Token               | Value (example) | Usage            |
|---------------------|-----------------|------------------|
| `input.border`      | `#D1D5DB`       | Default border   |
| `input.borderFocus` | `#2563EB`       | Focus ring       |
| `input.borderError` | `#DC2626`       | Error state      |
| `input.bg`          | `#FFFFFF`       | Background       |
| `input.textColor`   | `#111827`       | Input text color |
| `input.placeholder` | `#9CA3AF`       | Placeholder      |
| `input.helper`      | `#6B7280`       | Helper text      |
| `input.radius`      | `6px`           | Border radius    |

---

## Examples

```tsx
// Basic
<Input label="Email" placeholder="you@example.com" />

// With error
<Input
  label="Username"
  value={username}
  onChange={e => setUsername(e.target.value)}
  errorText="Username is already taken"
/>

// Disabled with icon
<Input label="API Key" value="sk-••••••••" leftIcon={<LockIcon />} disabled />

// Large size
<Input label="Search" size="lg" placeholder="Search anything..." />

```

---

## Out of Scope

- Textarea (separate component)
- Select / Combobox (separate component)
- File input (separate component)
- Uncontrolled mode
