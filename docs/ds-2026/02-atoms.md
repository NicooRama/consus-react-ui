# Consus DS 2026 — Especificación técnica: Componentes Atómicos

Cubre: **Button · Field (Input) · Checkbox · Radio · Switch · Badge · Tag · Tooltip.**
Depende de `01-tokens.md` (fase 1) y de las primitivas transversales de la fase 2.

---

## 0. Primitivas transversales (prerrequisito)

Estas cuatro utilidades se usan en *todos* los componentes de abajo. Se escriben una vez.

```ts
// src/styles/primitives.ts
import { css } from 'styled-components'

/**
 * Anillo de foco único de la librería.
 *
 * `outline` y no `box-shadow`: el box-shadow se recorta con `overflow:hidden` del contenedor
 * padre y desaparece; el outline no. Además `outline` respeta el modo de alto contraste de
 * Windows, donde `box-shadow` se elimina por completo.
 *
 * `:focus-visible` y no `:focus`: hoy hay 12 usos de `:focus` que muestran el anillo al hacer
 * click con el mouse. El anillo es para navegación por teclado.
 */
export const focusRing = css`
  &:focus { outline: none; }
  &:focus-visible {
    outline: var(--consus-focus-ring-width) solid var(--consus-focus-ring-color);
    outline-offset: var(--consus-focus-ring-offset);
    border-radius: inherit;
  }
`

/**
 * Expande el área táctil a 44×44 px (WCAG 2.2 · 2.5.8) SIN alterar el layout ni el tamaño
 * visual. Solo se activa en punteros gruesos, para no robar clicks en desktop.
 * Requiere `position: relative` en el host.
 */
export const touchTarget = css`
  @media (pointer: coarse) {
    &::after {
      content: '';
      position: absolute;
      top: 50%; left: 50%;
      translate: -50% -50%;
      width: max(100%, 44px);
      height: max(100%, 44px);
    }
  }
`

/** Oculta visualmente sin sacar del árbol de accesibilidad. Para labels de inputs nativos. */
export const visuallyHidden = css`
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
`

/** Transición estándar. `duration` ya es 0ms bajo prefers-reduced-motion (ver emit.ts). */
export const transition = (...props: string[]) => css`
  transition-property: ${props.join(', ')};
  transition-duration: var(--consus-dur-fast);
  transition-timing-function: var(--consus-ease-standard);
`
```

```ts
// src/hooks/useControllableState.ts
/**
 * Reemplaza el patrón `useState(prop) + useEffect(sync)` que hoy usa Checkbox.
 * Ese patrón pierde updates: si el padre revierte el valor al mismo que ya tenía el estado
 * interno tras un cambio local, el useEffect no dispara y la UI queda desincronizada del padre.
 */
export function useControllableState<T>(
  controlled: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void,
): [T, (value: T) => void] {
  const isControlled = controlled !== undefined
  const [uncontrolled, setUncontrolled] = useState(defaultValue)
  const value = isControlled ? controlled : uncontrolled

  const setValue = useCallback((next: T) => {
    if (!isControlled) setUncontrolled(next)
    onChange?.(next)
  }, [isControlled, onChange])

  return [value, setValue]
}
```

---

## 1. Button

### 1.1 Cambios respecto del actual

| Hoy | v5 | Motivo |
| --- | --- | --- |
| `color: ThemeColorIndex` (cualquier token) | `intent: 'brand'\|'neutral'\|'danger'\|'success'\|'warning'` | `color="gray.lightest"` compila y da blanco sobre blanco. `intent` no permite estados imposibles. |
| `variant: primary\|secondary\|tertiary` | `variant: solid\|outline\|ghost\|link` | Nombres que describen la forma, no la jerarquía. `primary` como *variante* chocaba con `primary` como *color*. |
| `adjustHue(347, …)` en hover | `var(--consus-bg-{intent}-solid-hover)` | Rotar el matiz 347° es un desplazamiento cromático arbitrario, no un oscurecimiento. |
| `&:focus` + `box-shadow` | `focusRing` con `:focus-visible` + `outline` | Anillo al click de mouse; se recorta en contenedores con overflow. |
| `opacity: .5` en disabled | Tokens `bg-disabled` / `fg-disabled` | `opacity` da ~2.3:1 de contraste. |
| `display:block` + `line-height` calculada | `inline-flex` + `gap` + `min-height` | Permite iconos y centra sin aritmética. |
| `width:100%` bajo 768px | Prop `fullWidth` | El viewport no sabe qué tan ancho es el contenedor del botón. |
| — | `loading`, `iconStart`, `iconEnd` | Estados requeridos por el alcance. |

**Compat:** `color` y los `variant` viejos siguen aceptándose, marcados `@deprecated`, mapeados
internamente (`primary→solid`, `secondary→outline`, `tertiary→ghost`; `color="error.*"→intent="danger"`).

### 1.2 Tokens

```
--consus-button-height-{sm|md|lg}    34px | 42px | 50px
--consus-button-px-{sm|md|lg}        12px | 16px | 20px
--consus-button-gap                  8px
--consus-button-font-{sm|md|lg}      text-xs | text-sm | text-md
--consus-button-radius               radius-md
```

Por intent (`{i}` ∈ brand·neutral·danger·success·warning), ya definidos en Tier 2:
`bg-{i}-solid`, `bg-{i}-solid-hover`, `bg-{i}-solid-active`, `bg-{i}-soft`,
`bg-{i}-soft-hover`, `bg-{i}-plain-hover`, `fg-{i}`, `border-{i}`.

### 1.3 Matriz variante × estado

| | `solid` | `outline` | `ghost` | `link` |
| --- | --- | --- | --- | --- |
| **default** | bg `-solid`, fg `on-solid`, borde transparente | bg transparente, fg `fg-{i}`, borde `border-{i}` | todo transparente, fg `fg-{i}` | transparente, fg `fg-{i}`, subrayado con `text-underline-offset` |
| **hover** | bg `-solid-hover` | bg `-soft`, borde `fg-{i}` | bg `-plain-hover` | color `-solid-hover`, subrayado más grueso |
| **active** | bg `-solid-active` | bg `-soft-hover` | bg `-soft` | — |
| **focus-visible** | `focusRing` (idéntico en las 4) | | | |
| **disabled** | bg `bg-disabled`, fg `fg-disabled`, borde `border-disabled` | bg transparente, fg/borde `*-disabled` | fg `fg-disabled` | fg `fg-disabled`, sin subrayado |
| **loading** | conserva los colores de default; contenido a `opacity:0`, spinner centrado en overlay | | | |

**`neutral` no usa `fg-{i}`** sino `fg-default`; es el único intent sin cromatismo propio.

### 1.4 API

```ts
export type ButtonIntent  = 'brand' | 'neutral' | 'danger' | 'success' | 'warning'
export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'link'
export type ButtonSize    = 'sm' | 'md' | 'lg'

export interface ButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  intent?: ButtonIntent          // default 'brand'
  variant?: ButtonVariant        // default 'solid'
  size?: ButtonSize              // default 'md'
  /** Ocupa el ancho del contenedor. Reemplaza el `width:100%` por media query. */
  fullWidth?: boolean
  /** Deshabilita e inserta un spinner. Anuncia el cambio vía aria-busy. */
  loading?: boolean
  /** Texto que lee el lector de pantalla mientras `loading`. Default: "Cargando". */
  loadingLabel?: string
  iconStart?: ReactNode
  iconEnd?: ReactNode
  /** Botón cuadrado solo-icono. Exige `aria-label`. */
  iconOnly?: boolean
  /** Estado presionado persistente (toggle). Emite `aria-pressed`. */
  pressed?: boolean
  asChild?: ElementType          // reemplaza `tag`, mismo comportamiento

  /** @deprecated usar `intent`. Se elimina en v6. */
  color?: ThemeColorIndex
  /** @deprecated `active` → usar `pressed`. */
  active?: boolean
}
```

### 1.5 Implementación (núcleo)

```tsx
const StyledButton = styled.button<{
  $intent: ButtonIntent; $variant: ButtonVariant; $size: ButtonSize
  $fullWidth: boolean; $iconOnly: boolean
}>`
  position: relative;                       /* requerido por touchTarget */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--consus-button-gap);

  min-height: var(--consus-button-height-${p => p.$size});
  padding-inline: ${p => p.$iconOnly ? '0' : `var(--consus-button-px-${p.$size})`};
  ${p => p.$iconOnly && css`aspect-ratio: 1; min-width: var(--consus-button-height-${p.$size});`}
  width: ${p => p.$fullWidth ? '100%' : 'auto'};

  font-family: inherit;
  font-size: var(--consus-button-font-${p => p.$size});
  font-weight: var(--consus-font-weight-semibold);
  line-height: var(--consus-line-height-tight);
  text-align: center;
  white-space: nowrap;

  border: 1px solid transparent;
  border-radius: var(--consus-button-radius);
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;

  ${transition('background-color', 'border-color', 'color', 'box-shadow')}
  ${focusRing}
  ${touchTarget}

  ${p => variantCss(p.$variant, p.$intent)}

  &:disabled, &[aria-disabled='true'] {
    cursor: not-allowed;
    background-color: var(--consus-bg-disabled);
    border-color: var(--consus-border-disabled);
    color: var(--consus-fg-disabled);
  }

  /* Loading: el contenido se oculta pero conserva el ancho — el botón no salta. */
  &[data-loading='true'] { cursor: progress; }
  &[data-loading='true'] .btn-content { opacity: 0; }
`

// El CSS por variante se resuelve con las MISMAS 8 claves para todo intent,
// por eso agregar un intent nuevo no toca este archivo.
const variantCss = (variant: ButtonVariant, i: ButtonIntent) => {
  const fg = i === 'neutral' ? 'var(--consus-fg-default)' : `var(--consus-fg-${i})`
  switch (variant) {
    case 'solid': return css`
      background-color: var(--consus-bg-${i}-solid);
      color: var(--consus-fg-on-solid);
      &:hover:not(:disabled)  { background-color: var(--consus-bg-${i}-solid-hover); }
      &:active:not(:disabled) { background-color: var(--consus-bg-${i}-solid-active); }
    `
    case 'outline': return css`
      background-color: transparent;
      border-color: var(--consus-border-${i});
      color: ${fg};
      &:hover:not(:disabled)  { background-color: var(--consus-bg-${i}-soft); border-color: ${fg}; }
      &:active:not(:disabled) { background-color: var(--consus-bg-${i}-soft-hover); }
    `
    case 'ghost': return css`
      background-color: transparent;
      color: ${fg};
      &:hover:not(:disabled)  { background-color: var(--consus-bg-${i}-plain-hover); }
      &:active:not(:disabled) { background-color: var(--consus-bg-${i}-soft); }
    `
    case 'link': return css`
      background-color: transparent;
      color: ${fg};
      min-height: auto; padding-inline: 0;
      text-decoration: underline;
      text-underline-offset: 3px;
      text-decoration-thickness: 1px;
      &:hover:not(:disabled) { text-decoration-thickness: 2px; color: var(--consus-bg-${i}-solid-hover); }
    `
  }
}
```

```tsx
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({
  intent, variant, size = 'md', fullWidth = false, loading = false,
  loadingLabel = 'Cargando', iconStart, iconEnd, iconOnly = false,
  pressed, disabled = false, asChild = 'button', type = 'button',
  color, active, children, ...props   // ← color/active: shim de compat
}, ref) {
  const resolvedIntent  = intent  ?? legacyColorToIntent(color)   ?? 'brand'
  const resolvedVariant = variant ?? legacyVariant(props)          ?? 'solid'
  const isPressed = pressed ?? active

  return (
    <StyledButton
      ref={ref} as={asChild} type={type}
      disabled={disabled || loading}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      aria-pressed={isPressed}
      $intent={resolvedIntent} $variant={resolvedVariant} $size={size}
      $fullWidth={fullWidth} $iconOnly={iconOnly}
      {...props}
    >
      <span className="btn-content">
        {iconStart && <span aria-hidden="true">{iconStart}</span>}
        {children}
        {iconEnd && <span aria-hidden="true">{iconEnd}</span>}
      </span>
      {loading && (
        <>
          <Spinner aria-hidden="true" />
          <span css={visuallyHidden} role="status">{loadingLabel}</span>
        </>
      )}
    </StyledButton>
  )
})
```

### 1.6 Reglas de accesibilidad

- **Rol:** `<button>` nativo. Si `asChild="a"`, exigir `href` — un `<a>` sin `href` no es focusable.
  Un `<a>` se activa con **Enter** únicamente; un `<button>`, con **Enter y Espacio**. No son
  intercambiables: si la acción navega, es link; si muta estado, es button.
- **`iconOnly` exige `aria-label`.** Se valida en dev:
  `if (iconOnly && !props['aria-label']) console.error(...)`.
- **`loading`:** `aria-busy="true"` + `disabled`. El texto de estado va en un `role="status"`
  visualmente oculto, no en el `aria-label` (que se leería en cada foco).
- **`pressed`:** emite `aria-pressed`. Solo para toggles reales; en un botón de acción,
  `aria-pressed` confunde al lector.
- **Disabled y foco:** un `<button disabled>` sale del orden de tabulación, así que un tooltip
  que explique *por qué* está deshabilitado nunca se puede leer. Cuando haga falta explicarlo,
  usar `aria-disabled="true"` + `onClick` no-op en vez de `disabled` — el botón sigue siendo
  focusable. El CSS ya contempla `&[aria-disabled='true']`.
- **Target táctil:** `touchTarget` lleva `sm` (34px) a 44×44 sin cambiar el layout.
- **Contraste:** todo par `bg-{i}-solid` / `fg-on-solid` está validado ≥4.5:1 en ambos modos por
  el test de la fase 6.

---

## 2. Field / Input

### 2.1 Cambios respecto del actual

| Hoy | v5 | Motivo |
| --- | --- | --- |
| `selectOnFocus = true` por defecto | `selectOnFocus = false` | Seleccionar todo al enfocar destruye el contenido con la siguiente tecla. Es hostil al editar un valor existente. |
| `size?: Spacing` (10 valores, solo 3 resuelven) | `size?: 'sm'\|'md'\|'lg'` | El tipo prometía 10 tamaños; 7 caían al fallback. |
| `padding-left: 40px` mágico para el icono | `padding-inline-start: calc(icon-inset*2 + icon-size)` | Se rompía al cambiar el tamaño del icono. |
| `pointer-events:none` en el wrapper disabled | `disabled` en el input + estilo del wrapper | `pointer-events:none` también mata el tooltip explicativo. |
| Error solo por `errorText` | `invalid` + `errorText` + `aria-live` | Se necesita marcar inválido sin mensaje, y anunciar el mensaje cuando aparece. |
| `&:focus { border-color }` | `focusRing` + borde | El cambio de borde solo no alcanza para 1.4.11. |
| — | `@container` para layout label/campo | Requisito de alcance. |

### 2.2 Tokens

```
--consus-field-height-{sm|md|lg}   (= button-height-*, compartido a propósito)
--consus-field-px                  12px
--consus-field-bg / -border / -border-hover / -border-focus / -border-invalid
--consus-field-placeholder
--consus-field-icon-inset          12px
--consus-field-icon-size           16px
```

> La alineación Input↔Button ya no depende de que `paddingY` coincida por convención entre
> `theme.input.sizes` y `theme.button.sizes` (frágil: un consumidor que redefina uno rompe la
> alineación en silencio). Ahora `--consus-field-height-md` **es** `--consus-button-height-md`.

### 2.3 Estados

| Estado | Señal visual | Señal programática |
| --- | --- | --- |
| default | borde `field-border` | — |
| hover | borde `field-border-hover` | — |
| focus | borde `field-border-focus` + `focusRing` | — |
| invalid | borde `field-border-invalid` + icono de alerta | `aria-invalid="true"`, `aria-describedby`→error |
| disabled | bg `bg-disabled`, fg `fg-disabled`, cursor `not-allowed` | `disabled` |
| readonly | bg `bg-surface-sunken`, borde `border-muted` | `readOnly` |
| loading | spinner en el slot derecho | `aria-busy="true"` |
| con valor | — | `data-filled` (para labels flotantes futuras) |

El error **nunca** se comunica solo por color (1.4.1): siempre lleva icono + texto.

### 2.4 API

```ts
export interface FieldProps extends Omit<ComponentPropsWithoutRef<'input'>, 'size'> {
  label: string                  // requerido; si se quiere ocultar → hideLabel
  hideLabel?: boolean            // aplica visuallyHidden, NO elimina el label
  size?: 'sm' | 'md' | 'lg'
  helperText?: string
  errorText?: string
  invalid?: boolean              // inválido sin mensaje
  required?: boolean
  optionalHint?: boolean         // marca "(opcional)" en vez de "*" en los requeridos
  iconStart?: ReactNode
  iconEnd?: ReactNode
  loading?: boolean
  selectOnFocus?: boolean        // default false (era true)
  onTextChange?: (value: string) => void
  mask?: string | MaskFn
  format?: (value: string) => string
  rawValue?: boolean
}
```

### 2.5 Layout con container query

```ts
const FieldRoot = styled.div`
  container-type: inline-size;
  container-name: field;
  display: grid;
  gap: var(--consus-space-2);
`

/* Bajo 380px de CONTENEDOR (no de viewport): label arriba, campo abajo.
   Por encima: label a la izquierda en una grilla de 2 columnas. */
const FieldLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--consus-space-2);

  @container field (min-width: 380px) {
    &[data-orientation='horizontal'] {
      grid-template-columns: minmax(120px, 1fr) 2fr;
      align-items: start;
    }
  }
`
```

Esto es lo que `mobileMediaQuery` no puede hacer: un `Field` dentro de un sidebar de 300px en
un monitor de 2560px se apila correctamente.

### 2.6 Reglas de accesibilidad

- **`label` es obligatorio en el tipo.** Es la forma más efectiva de eliminar campos sin nombre
  accesible: el compilador lo exige. `hideLabel` oculta visualmente, nunca elimina.
- **`htmlFor` / `id`** vía `useId()` — ya está bien resuelto hoy, se conserva.
- **`aria-describedby`** apunta a helper **y** error, en ese orden, separados por espacio.
  Cuando hay error, se anuncian ambos.
- **Validación en tiempo real:** el contenedor del mensaje de error existe siempre en el DOM con
  `role="alert"` vacío. Si se monta recién cuando hay error, muchos lectores no lo anuncian.
  Además, validar en `blur` y **no** en cada tecla: anunciar "email inválido" mientras se tipea
  la tercera letra es ruido.
- **`required`:** `required` + `aria-required`. El `*` va con `aria-hidden` y el label incluye
  la palabra "obligatorio" en texto oculto — un asterisco no se lee.
- **Iconos decorativos:** `aria-hidden="true"`. Si el icono es un botón (mostrar contraseña),
  es un `<button>` real con `aria-label` y `aria-pressed`.
- **Zoom:** al usar `rem` fluido, el campo respeta el zoom de texto al 200% (1.4.4).

---

## 3. Checkbox · Radio · Switch

### 3.1 El cambio estructural

El `Checkbox` actual es un `<button>` (`ButtonWrapper`) que contiene un `<div onClick>` y otro
`<div onClick>`. Eso es:

- **Fallo 4.1.2 crítico:** no hay `role="checkbox"` ni `aria-checked`. Un lector de pantalla
  anuncia "botón", no "casilla, no marcada".
- **HTML inválido:** controles interactivos anidados dentro de un `<button>`.
- **Sin participación en formularios:** no envía valor, no funciona con `FormData`, sin
  `:invalid`, sin `indeterminate`.
- **17×17 px:** por debajo del mínimo de 24×24 (2.5.8).
- **Estado duplicado:** `useState(checked)` + `useEffect` — el bug descrito en la fase 2.

**Los tres pasan a: input nativo visualmente oculto + indicador hermano estilizado.**
El input nativo mantiene el foco, el teclado, la semántica, el formulario y el
`indeterminate`; el hermano se dibuja con `:checked + .indicator`. Es la única técnica que
no requiere reimplementar accesibilidad.

### 3.2 Tokens

```
--consus-control-size-{sm|md|lg}   16px | 20px | 24px
--consus-control-radius            radius-sm  (radius-full para Radio)
--consus-switch-track-w            40px
--consus-switch-track-h            24px
--consus-switch-thumb              20px
```

### 3.3 Checkbox — implementación

```tsx
const Root = styled.label<{ $size: ControlSize }>`
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: var(--consus-space-3);
  cursor: pointer;
  ${touchTarget}
  &:has(input:disabled) { cursor: not-allowed; color: var(--consus-fg-disabled); }
`

const HiddenInput = styled.input`
  ${visuallyHidden}
`

const Indicator = styled.span<{ $size: ControlSize }>`
  flex: none;
  display: grid;
  place-items: center;
  inline-size: var(--consus-control-size-${p => p.$size});
  block-size: var(--consus-control-size-${p => p.$size});
  /* Centra el cuadro con la primera línea del label sin importar el line-height. */
  margin-block-start: calc((1lh - var(--consus-control-size-${p => p.$size})) / 2);

  background: var(--consus-bg-surface);
  border: 1.5px solid var(--consus-border-strong);
  border-radius: var(--consus-control-radius);
  color: var(--consus-fg-on-solid);
  ${transition('background-color', 'border-color')}

  /* El check se dibuja con clip-path y se revela animando el ancho: sin SVG, sin capas. */
  &::after {
    content: '';
    inline-size: 60%; block-size: 60%;
    scale: 0;
    background: currentColor;
    clip-path: polygon(14% 44%, 0 65%, 40% 100%, 100% 22%, 82% 6%, 38% 62%);
    ${transition('scale')}
    transition-timing-function: var(--consus-ease-spring);
  }

  input:checked + &,
  input:indeterminate + & {
    background: var(--consus-bg-brand-solid);
    border-color: var(--consus-bg-brand-solid);
  }
  input:checked + &::after { scale: 1; }

  /* Indeterminate: guion, no check. */
  input:indeterminate + &::after {
    scale: 1;
    clip-path: none;
    block-size: 2px;
    inline-size: 55%;
    border-radius: 1px;
  }

  input:hover:not(:disabled) + &         { border-color: var(--consus-bg-brand-solid); }
  input:checked:hover:not(:disabled) + & { background: var(--consus-bg-brand-solid-hover); }

  /* El anillo va en el INDICADOR, pero lo dispara el foco del INPUT oculto. */
  input:focus-visible + & {
    outline: var(--consus-focus-ring-width) solid var(--consus-focus-ring-color);
    outline-offset: var(--consus-focus-ring-offset);
  }

  input:disabled + & {
    background: var(--consus-bg-disabled);
    border-color: var(--consus-border-disabled);
    color: var(--consus-fg-disabled);
  }
`
```

```tsx
export interface CheckboxProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange' | 'type'> {
  size?: ControlSize                    // 'sm' | 'md' | 'lg', default 'md'
  indeterminate?: boolean
  invalid?: boolean
  errorText?: string
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void
  children?: ReactNode                  // el label
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { size = 'md', indeterminate = false, invalid, errorText, checked, defaultChecked,
    disabled, onChange, children, className, ...props }, ref) {

  const innerRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => innerRef.current!, [])

  // `indeterminate` NO tiene atributo HTML: solo existe como propiedad del DOM.
  useEffect(() => {
    if (innerRef.current) innerRef.current.indeterminate = indeterminate
  }, [indeterminate])

  const errorId = useId()

  return (
    <Root $size={size} className={className}>
      <HiddenInput
        ref={innerRef} type="checkbox"
        checked={checked} defaultChecked={defaultChecked} disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={errorText ? errorId : undefined}
        onChange={e => onChange?.(e.target.checked, e)}
        {...props}
      />
      <Indicator $size={size} aria-hidden="true" />
      {children && <span>{children}</span>}
      {errorText && <span id={errorId} role="alert">{errorText}</span>}
    </Root>
  )
})
```

**Qué se gana, gratis:** `role`/`aria-checked` correctos, Espacio para alternar, participación
en `<form>`, `FormData`, `:indeterminate`, autofill, y compatibilidad con librerías de
formularios (`react-hook-form` registra el input directo).

### 3.4 Radio

Idéntico al Checkbox salvo: `type="radio"`, `border-radius: var(--consus-radius-full)`, y el
`::after` es un punto (`border-radius:50%`) en vez de un check.

**Regla de grupo — el error más común:** los radios **deben** compartir `name` y estar dentro
de un `<fieldset>` con `<legend>`. Sin eso, el lector anuncia "opción 1 de 1" en cada uno y
las flechas no navegan entre ellos. Por eso se provee un `RadioGroup` que lo garantiza:

```tsx
export const RadioGroup = ({ label, name, value, onChange, orientation = 'vertical', children }) => (
  <fieldset role="radiogroup" aria-orientation={orientation}>
    <legend>{label}</legend>
    <RadioContext.Provider value={{ name, value, onChange }}>{children}</RadioContext.Provider>
  </fieldset>
)
```

El teclado (↑↓←→ para moverse, con roving focus) lo aporta el navegador con inputs nativos que
comparten `name`. No hay que implementarlo.

### 3.5 Switch

Se elimina `rc-switch` (≈150 líneas de números mágicos —`Math.abs(height - 32)`, `left: calc(6px - …)`—
más `black`, `#ccc` y `#9e9e9e` hardcodeados que rompen dark mode).

```tsx
const Track = styled.span`
  position: relative;
  flex: none;
  inline-size: var(--consus-switch-track-w);
  block-size: var(--consus-switch-track-h);
  border-radius: var(--consus-radius-full);
  background: var(--consus-bg-neutral-solid);
  ${transition('background-color')}

  &::after {                                   /* thumb */
    content: '';
    position: absolute;
    inset-block-start: 2px;
    inset-inline-start: 2px;
    inline-size: var(--consus-switch-thumb);
    block-size: var(--consus-switch-thumb);
    border-radius: var(--consus-radius-full);
    background: var(--consus-bg-surface);
    box-shadow: var(--consus-shadow-1);
    ${transition('translate')}
    transition-timing-function: var(--consus-ease-spring);
  }

  input:checked + & { background: var(--consus-bg-brand-solid); }
  /* `translate` lógico: se invierte solo en RTL. */
  input:checked + &::after {
    translate: calc(var(--consus-switch-track-w) - var(--consus-switch-thumb) - 4px) 0;
  }
  input:focus-visible + & {
    outline: var(--consus-focus-ring-width) solid var(--consus-focus-ring-color);
    outline-offset: var(--consus-focus-ring-offset);
  }
  input:disabled + & { background: var(--consus-bg-disabled); }
`
```

```ts
export interface SwitchProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange' | 'type'> {
  size?: ControlSize
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void
  children?: ReactNode
  /** @deprecated el texto dentro del track no escala ni traduce; usar `children`. */
  checkedText?: string
  /** @deprecated */
  unCheckedText?: string
}
```

**Accesibilidad del Switch:**
- `<input type="checkbox" role="switch">`. Con `role="switch"` el lector anuncia
  "activado/desactivado" en vez de "marcado/no marcado" — que es la semántica correcta:
  un switch aplica el cambio **de inmediato**, un checkbox espera un submit.
- **No lleva `aria-checked` manual:** el input nativo ya lo deriva de `checked`. Ponerlo a mano
  crea dos fuentes de verdad.
- **Nunca dentro de un form que requiera submit.** Si la acción necesita confirmación, es un
  Checkbox, no un Switch.
- Se elimina el `width={120}` fijo y el texto interno (`checkedText`/`unCheckedText`): un texto
  dentro del track no soporta traducción ni escalado de fuente. El label va afuera, como `children`.

---

## 4. Badge y Tag

Hoy están conflacionados. Se separan por **función**, que es lo que determina la semántica:

| | `Badge` | `Tag` |
| --- | --- | --- |
| Función | **Estado**, no interactivo | **Metadato**, opcionalmente interactivo |
| Elemento | `<span>` | `<span>` o `<button>` según `onClick` |
| Ejemplo | "Activo", "Pendiente", "3" | filtro, etiqueta, chip removible |
| Foco | no focusable | focusable si es interactivo |

### 4.1 Badge — correcciones

| Hoy | v5 |
| --- | --- |
| `variant`/`size` **no son transient** → se filtran al DOM y React warnea | `$variant`/`$size` |
| `({size}: any)` y `({variant}: any)` en las interpolaciones | tipado real (viola la regla 3 de `MIGRATION_PATTERN.md`) |
| `pending` y `warning` son idénticos (ambos `warn`) | `pending` → `neutral`; se elimina la duplicación |
| `children: string` | `ReactNode` |
| `padding: 6px 12px`, `font-size:14px`, `border-radius:56px` hardcodeados | tokens |
| `text-transform: uppercase` forzado | opcional; el uppercase forzado rompe acrónimos y traducciones |
| `<div>` con `display:flex` | `<span>` con `inline-flex` — un `<div>` dentro de un párrafo es HTML inválido |

```ts
export type BadgeIntent = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'
export type BadgeVariant = 'soft' | 'solid' | 'outline'

export interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  intent?: BadgeIntent          // default 'neutral'
  variant?: BadgeVariant        // default 'soft'
  size?: 'sm' | 'md'            // default 'md'
  /** Punto de color a la izquierda. Decorativo. */
  dot?: boolean
  children?: ReactNode

  /** @deprecated mapeo: information→info, pending→neutral, error→danger */
  legacyVariant?: 'default' | 'information' | 'pending' | 'success' | 'warning' | 'error'
}
```

**Accesibilidad:**
- **Un badge de estado no es decorativo.** Si dice "Vencido" junto a una factura, esa palabra
  debe leerse. `<span>` con texto real: se lee solo.
- **Si el badge es la única señal**, agregar contexto oculto:
  `<Badge>Vencido<span css={visuallyHidden}> — estado de la factura</span></Badge>`.
- **`dot` es `aria-hidden`.** Un punto de color sin texto viola 1.4.1 (color como único medio).
  Por eso `dot` nunca reemplaza al texto, lo acompaña.
- **Badge de conteo dinámico** (notificaciones): envolver en `aria-live="polite"` y dar el
  texto completo — `aria-label="3 notificaciones sin leer"`, no "3".
- Pares `soft` validados: `bg-{i}-soft` / `fg-{i}` ≥ 4.5:1 en ambos modos.

### 4.2 Tag — corrección crítica de contraste

El `Tag` actual usa `color = 'tag'` (`#eef1f6`, gris muy claro) con `color: white` **hardcodeado**.
Contraste ≈ **1.2:1**. Es ilegible, y es el default.

```ts
export interface TagProps {
  intent?: BadgeIntent           // default 'neutral'
  variant?: 'soft' | 'outline'   // default 'soft' — nunca `solid` con texto blanco fijo
  size?: 'sm' | 'md'
  /** Convierte el tag en botón. Sin esto, renderiza <span> no focusable. */
  onClick?: () => void
  /** Muestra la "x" de quitar. Requiere `removeLabel`. */
  onRemove?: () => void
  removeLabel?: string           // p.ej. "Quitar filtro Categoría"
  selected?: boolean
  disabled?: boolean
  children: ReactNode
}
```

**Reglas:**
- El color de texto **siempre** sale de `--consus-fg-{intent}` (validado contra su `soft`).
  Nunca `color: white` literal.
- Los estados dejan de calcularse (`darken(0.1, …)`) y pasan a `bg-{i}-soft-hover`.
- **La "x" de quitar es un `<button>` propio**, no un handler en el tag. Anidar un botón dentro
  de otro es inválido; además con un solo elemento no se puede distinguir "seleccionar" de
  "quitar" por teclado. Estructura: `<span>` contenedor → `<button>` cuerpo + `<button>` quitar.
- Si es removible: **Delete y Backspace** también quitan, además del click en la "x".
- Tras quitar, el foco pasa al tag siguiente (o al contenedor si era el último). Perder el foco
  al `<body>` es el fallo más común de los grupos de chips.
- El grupo de tags va en `<ul role="list">` con `<li>`, para que se anuncie "lista de 5 elementos".

---

## 5. Tooltip

### 5.1 Problemas actuales

`WithTooltip` hace `cloneElement` inyectando `data-tooltip-id` / `data-tooltip-content`.
`react-tooltip` renderiza el contenido en un portal, pero:

- **No hay `aria-describedby`** entre el ancla y el tooltip → el lector nunca lo lee.
- **`z-index: 2`** hardcodeado: queda debajo de modales y dropdowns.
- **Solo hover.** Sin trigger por foco → inaccesible por teclado (1.4.13).
- **Sin Escape** para descartar (1.4.13 exige *dismissible*).
- **Sin hover-bridge:** si el usuario mueve el mouse hacia el tooltip, se cierra
  (1.4.13 exige *hoverable*).
- `content: string` — no admite formato, pero tampoco lo restringe a texto corto.

### 5.2 Contrato v5

```ts
export interface TooltipProps {
  /** Solo texto. Un tooltip no puede contener elementos interactivos. */
  content: string
  children: ReactElement
  placement?: 'top' | 'bottom' | 'start' | 'end'   // lógicos, no left/right (RTL)
  /** Retardo de apertura por hover. 0 al enfocar por teclado. */
  openDelay?: number      // default 400
  closeDelay?: number     // default 150 — cubre el traslado del mouse al tooltip
  maxWidth?: number       // default 260
  disabled?: boolean
}
```

### 5.3 Reglas de accesibilidad (WCAG 2.1 · 1.4.13)

Las tres condiciones del criterio, explícitas:

1. **Descartable:** `Escape` cierra el tooltip sin mover el foco.
2. **Sobrevolable:** el puntero puede entrar al tooltip sin que se cierre. Se logra con
   `closeDelay ≥ 100ms` y un área puente entre ancla y tooltip.
3. **Persistente:** no se cierra solo por tiempo; solo por blur, Escape, o salida del puntero.

Además:

- **`aria-describedby`** del ancla → id del tooltip. `role="tooltip"` en el contenido.
- **Se abre con foco de teclado**, no solo con hover.
- **Nunca contenido esencial.** Un tooltip es refuerzo. Si la información es necesaria para
  completar la tarea, va en `helperText` visible. En táctil no hay hover: el contenido
  simplemente no existe para esos usuarios.
- **Nunca sobre un elemento `disabled`.** Un `<button disabled>` no emite eventos de puntero ni
  recibe foco. Si hay que explicar por qué está deshabilitado → `aria-disabled` (ver §1.6).
- **`z-index: var(--consus-z-tooltip)`** (1400): por encima de modal (1100) y popover (1200).
- **Solo texto.** Si necesita links o botones → es un Popover (`role="dialog"`), con foco
  gestionado. Se valida en dev: `typeof content !== 'string' → console.error`.
- El icono/ancla no debe ser `aria-hidden`, o el `aria-describedby` apunta a la nada.

---

## 6. Checklist de la fase 3

- [ ] `styles/primitives.ts` (focusRing, touchTarget, visuallyHidden, transition)
- [ ] `hooks/useControllableState.ts`
- [ ] Button con `intent`/`variant` + shim de compat + `loading`/`iconOnly`/`fullWidth`
- [ ] Field con `label` obligatorio, `selectOnFocus:false` y container query
- [ ] Checkbox / Radio / Switch reescritos sobre input nativo
- [ ] `RadioGroup` con fieldset + legend
- [ ] `rc-switch` fuera de `dependencies`
- [ ] Badge con props transient y `pending` desduplicado
- [ ] Tag con contraste corregido y botón de remover separado
- [ ] Tooltip con las 3 condiciones de 1.4.13
- [ ] Historias de Storybook con matriz completa de estados (incluye `:focus-visible` forzado)
- [ ] `@storybook/addon-a11y` sin violaciones en los 8 componentes
- [ ] Tests: teclado (Tab/Espacio/Enter/Escape/flechas) y roles ARIA por componente
