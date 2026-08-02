# Consus DS 2026 — Arquitectura de Design Tokens

Tres capas. La regla que las gobierna:

> **Un componente nunca lee una primitiva. Una primitiva nunca se expone al consumidor.
> Entre ambas siempre hay una capa semántica, y es la única que cambia entre light y dark.**

```
Tier 1  PRIMITIVE    →  Tier 2  SEMANTIC        →  Tier 3  COMPONENT
blue.600 = #1f6fd6      --consus-brand-solid       --consus-button-solid-bg
(inmutable, sin modo)   (invierte por modo)        (alias, punto de decisión local)
```

Estructura de archivos:

```
src/tokens/
  primitives.ts      Tier 1 — valores crudos. Sin semántica. No se exporta al público.
  semantic.light.ts  Tier 2 — mapa semántico → primitiva, modo claro
  semantic.dark.ts   Tier 2 — mismo contrato, modo oscuro
  components.ts      Tier 3 — tokens por componente
  emit.ts            Serializa Tier 2 + 3 a CSS custom properties
  theme.facade.ts    Reconstruye el objeto `ConsusTheme` con valores var()
```

---

## 1. Convención de nombres

```
--consus-{categoría}-{rol}[-{prominencia}][-{estado}]
```

| Segmento | Valores |
| --- | --- |
| categoría | `bg` `fg` `border` `shadow` `space` `radius` `text` `dur` `ease` `z` |
| rol | `canvas` `surface` `default` `muted` `subtle` `brand` `danger` `success` `warning` `info` `neutral` |
| prominencia | `solid` (fondo saturado) · `soft` (fondo teñido) · `plain` (sin fondo) |
| estado | `hover` `active` `disabled` `focus` |

Ejemplos: `--consus-bg-brand-solid-hover`, `--consus-fg-danger-soft`, `--consus-border-focus`.

**Prohibido en el nombre:** el color literal (`--blue-button`), el componente en Tier 2
(`--card-bg` va en Tier 3), y el valor (`--space-12px`).

---

## 2. Tier 1 — Primitivas

### 2.1 Color: rampas numéricas de 11 pasos

Se reemplaza la escala `darkest…lightest` (7 pasos, sin orden numérico, imposible de interpolar)
por rampas `50…950`. **La escala vieja se conserva como alias derivado** para no romper
`ThemeColorIndex`:

| Alias legacy | Paso numérico |
| --- | --- |
| `lightest` | `100` |
| `lighten` | `200` |
| `light` | `400` |
| `normal` | `600` |
| `dark` | `700` |
| `darken` | `800` |
| `darkest` | `900` |

```ts
// src/tokens/primitives.ts
export const palette = {
  blue: {
    50:'#eff6ff',100:'#d6e5f8',200:'#b3d0f2',300:'#8fb8ec',400:'#4f8fe0',
    500:'#2b7ddb',600:'#1f6fd6',700:'#1856a6',800:'#123f7b',900:'#0b2e59',950:'#07203e',
  },
  slate: {
    0:'#ffffff',50:'#f8fafc',100:'#f5f7fa',200:'#eef1f6',300:'#dde2ea',400:'#b7bfcc',
    500:'#8a92a0',600:'#5c6470',700:'#3f4650',800:'#2b2f36',900:'#1a1d21',950:'#0e1013',
  },
  green: { /* … 50…950 */ },
  red:   { /* … */ },
  amber: { /* … */ },
  cyan:  { /* … */ },
} as const

/** Puente hacia el contrato público `ColorScale`. */
export const toColorScale = (ramp: Record<number, string>) => ({
  lightest: ramp[100], lighten: ramp[200], light: ramp[400], normal: ramp[600],
  dark: ramp[700], darken: ramp[800], darkest: ramp[900],
})
```

> **Nota de calibración:** los pasos `50–400` de cada rampa se eligen para que el par
> *(fondo `100`, texto `700`)* supere 4.5:1 y el par *(fondo `600`, texto blanco)* supere 4.5:1.
> Eso es lo que hace que `soft` y `solid` sean seguros por construcción. El test de la fase 6
> verifica exactamente esos pares.

### 2.2 Espaciado — base 4pt

```ts
export const space = {
  0:'0px', 1:'2px', 2:'4px', 3:'8px', 4:'12px', 5:'16px',
  6:'24px', 7:'32px', 8:'48px', 9:'64px', 10:'96px',
} as const

/** Alias legacy — mismos valores que el theme actual. */
export const spaceAlias = {
  xxs: space[1], xs: space[2], sm: space[3], md: space[4], lg: space[5],
  xlg: space[6], x1: space[7], x2: space[8], x3: space[9], x4: space[10],
} as const
```

### 2.3 Tipografía fluida

Escala con `clamp()` — crece con el viewport sin media queries y sin romper el zoom del navegador
(el término `rem` intermedio es obligatorio para no violar WCAG 1.4.4).

```ts
export const fontSize = {
  xxs:  'clamp(0.625rem, 0.60rem + 0.12vw, 0.6875rem)', // 10 → 11
  xs:   'clamp(0.75rem,  0.72rem + 0.15vw, 0.8125rem)', // 12 → 13
  sm:   'clamp(0.875rem, 0.84rem + 0.18vw, 0.9375rem)', // 14 → 15
  md:   'clamp(1rem,     0.95rem + 0.25vw, 1.0625rem)', // 16 → 17
  lg:   'clamp(1.25rem,  1.15rem + 0.50vw, 1.5rem)',    // 20 → 24
  xlg:  'clamp(1.5rem,   1.35rem + 0.75vw, 1.875rem)',  // 24 → 30
  xxlg: 'clamp(2rem,     1.75rem + 1.25vw, 2.5rem)',    // 32 → 40
  xxxlg:'clamp(2.5rem,   2.10rem + 2.00vw, 3.5rem)',    // 40 → 56
} as const

export const lineHeight = { tight:'1.2', snug:'1.35', normal:'1.5', relaxed:'1.65' } as const
export const fontWeight = { light:300, regular:400, semiBold:600, bold:700 } as const

/** Altura de línea del contenido de un control. Reemplaza `fieldContentHeight: 16`. */
export const controlLineHeight = '1.25rem'
```

> `fontSize` pasa de `number` a `string`. Los 18 sitios `${theme.font.size.x}px` se migran
> en la fase 5 (codemod). Hasta entonces el facade expone **ambos**: `font.size.md` (number,
> deprecado) y `font.fluid.md` (string).

### 2.4 Radios, elevación, movimiento, z-index

```ts
export const radius = { none:'0', sm:'4px', md:'6px', lg:'10px', xl:'16px', full:'9999px' } as const

// Elevación en dos partes: sombra ambiental + sombra direccional. Los valores de dark mode
// son distintos (más opacos y con un borde luminoso), por eso viven en Tier 2, no acá.
export const shadowLight = {
  0:'none',
  1:'0 1px 2px rgb(16 24 40 / .06), 0 1px 3px rgb(16 24 40 / .10)',
  2:'0 2px 4px rgb(16 24 40 / .06), 0 4px 8px rgb(16 24 40 / .08)',
  3:'0 4px 8px rgb(16 24 40 / .06), 0 12px 24px rgb(16 24 40 / .10)',
  4:'0 8px 16px rgb(16 24 40 / .08), 0 24px 48px rgb(16 24 40 / .14)',
} as const
export const shadowDark = {
  0:'none',
  1:'0 1px 2px rgb(0 0 0 / .40), inset 0 0 0 1px rgb(255 255 255 / .04)',
  2:'0 2px 6px rgb(0 0 0 / .48), inset 0 0 0 1px rgb(255 255 255 / .05)',
  3:'0 8px 20px rgb(0 0 0 / .55), inset 0 0 0 1px rgb(255 255 255 / .06)',
  4:'0 16px 40px rgb(0 0 0 / .62), inset 0 0 0 1px rgb(255 255 255 / .07)',
} as const

export const duration = { instant:'0ms', fast:'120ms', normal:'200ms', slow:'320ms', slower:'480ms' } as const
export const easing = {
  standard:'cubic-bezier(0.2, 0, 0, 1)',   // entrada+salida, uso general
  entrance:'cubic-bezier(0, 0, 0, 1)',     // algo que aparece: rápido al inicio
  exit:    'cubic-bezier(0.3, 0, 1, 1)',   // algo que se va: acelera al final
  spring:  'cubic-bezier(0.34, 1.56, 0.64, 1)', // rebote leve (switch, checkbox)
} as const

export const zIndex = {
  base:0, raised:10, sticky:100, header:200, overlay:1000,
  modal:1100, popover:1200, toast:1300, tooltip:1400,
} as const
```

---

## 3. Tier 2 — Semánticas

Contrato compartido: **light y dark exponen exactamente las mismas claves.** Un token que
existe en uno y no en el otro es un error de tipo.

```ts
// src/tokens/semantic.light.ts
import { palette as p, shadowLight } from './primitives'

export const semanticLight = {
  // ── Superficies ────────────────────────────────────────────
  'bg-canvas':          p.slate[100],  // fondo de la app
  'bg-surface':         p.slate[0],    // card, panel
  'bg-surface-raised':  p.slate[0],    // popover, dropdown (se separa por sombra)
  'bg-surface-sunken':  p.slate[50],   // well, table header
  'bg-overlay':         'rgb(16 24 40 / .48)',

  // ── Contenido ──────────────────────────────────────────────
  'fg-default':  p.slate[800],
  'fg-muted':    p.slate[600],
  'fg-subtle':   p.slate[500],
  'fg-on-solid': p.slate[0],
  'fg-disabled': p.slate[400],

  // ── Bordes ─────────────────────────────────────────────────
  'border-default': p.slate[300],
  'border-muted':   p.slate[200],
  'border-strong':  p.slate[400],
  'border-focus':   p.blue[600],
  'border-disabled':p.slate[200],

  // ── Estado deshabilitado (NO es opacity) ───────────────────
  'bg-disabled': p.slate[100],

  // ── Intents ────────────────────────────────────────────────
  // Cada intent expone 8 tokens. Este es el contrato que hace que
  // `intent` sea intercambiable en cualquier componente.
  'bg-brand-solid':         p.blue[600],
  'bg-brand-solid-hover':   p.blue[700],
  'bg-brand-solid-active':  p.blue[800],
  'bg-brand-soft':          p.blue[100],
  'bg-brand-soft-hover':    p.blue[200],
  'bg-brand-plain-hover':   p.blue[50],
  'fg-brand':               p.blue[700],  // texto sobre soft/plain  → 4.5:1 vs blue[100] ✓
  'border-brand':           p.blue[300],

  'bg-danger-solid':        p.red[600],
  'bg-danger-solid-hover':  p.red[700],
  'bg-danger-solid-active': p.red[800],
  'bg-danger-soft':         p.red[100],
  'bg-danger-soft-hover':   p.red[200],
  'bg-danger-plain-hover':  p.red[50],
  'fg-danger':              p.red[700],
  'border-danger':          p.red[300],

  // …idéntico para success / warning / info / neutral

  // ── Elevación ──────────────────────────────────────────────
  'shadow-1': shadowLight[1], 'shadow-2': shadowLight[2],
  'shadow-3': shadowLight[3], 'shadow-4': shadowLight[4],
} as const

export type SemanticTokens = typeof semanticLight
```

```ts
// src/tokens/semantic.dark.ts
import { palette as p, shadowDark } from './primitives'
import type { SemanticTokens } from './semantic.light'

export const semanticDark: SemanticTokens = {
  'bg-canvas':         p.slate[950],
  'bg-surface':        p.slate[900],
  'bg-surface-raised': p.slate[800],   // en dark la elevación SUBE en luminosidad
  'bg-surface-sunken': p.slate[950],
  'bg-overlay':        'rgb(0 0 0 / .70)',

  'fg-default':  p.slate[100],
  'fg-muted':    p.slate[400],
  'fg-subtle':   p.slate[500],
  'fg-on-solid': p.slate[0],
  'fg-disabled': p.slate[600],

  'border-default': p.slate[700],
  'border-muted':   p.slate[800],
  'border-strong':  p.slate[600],
  'border-focus':   p.blue[400],
  'border-disabled':p.slate[800],

  'bg-disabled': p.slate[800],

  // En dark, `solid` BAJA de saturación y `soft` se vuelve casi transparente:
  // un `blue[100]` sobre fondo oscuro es un bloque de luz que quema.
  'bg-brand-solid':        p.blue[500],
  'bg-brand-solid-hover':  p.blue[400],
  'bg-brand-solid-active': p.blue[300],
  'bg-brand-soft':         'color-mix(in oklab, ' + p.blue[500] + ' 18%, transparent)',
  'bg-brand-soft-hover':   'color-mix(in oklab, ' + p.blue[500] + ' 26%, transparent)',
  'bg-brand-plain-hover':  'color-mix(in oklab, ' + p.blue[500] + ' 12%, transparent)',
  'fg-brand':              p.blue[300],
  'border-brand':          'color-mix(in oklab, ' + p.blue[500] + ' 40%, transparent)',

  // …idéntico para los demás intents

  'shadow-1': shadowDark[1], 'shadow-2': shadowDark[2],
  'shadow-3': shadowDark[3], 'shadow-4': shadowDark[4],
}
```

**Las tres reglas de inversión que hay que respetar** (y que un `darken()` calculado jamás
podría cumplir):

1. En light la elevación se marca con **sombra**; en dark, con **luminosidad creciente de la
   superficie** (`900 → 800 → 700`) más un borde interior sutil. Una sombra sobre negro no se ve.
2. Los `solid` **bajan un paso o dos** en dark (`600 → 500`), porque el mismo azul contra
   fondo oscuro se percibe más saturado y vibra.
3. Los `soft` dejan de ser tintes claros y pasan a ser el color de intent con alfa
   (`color-mix`). Así heredan el fondo de la superficie sobre la que estén.

### 3.1 Tokens de foco y movimiento

```ts
'focus-ring-color': p.blue[600],   // dark: p.blue[400]
'focus-ring-width': '2px',
'focus-ring-offset':'2px',
```

---

## 4. Tier 3 — Tokens de componente

Solo se crea un token Tier 3 cuando existe una **decisión de diseño local** que un consumidor
podría querer cambiar sin tocar el resto del sistema. Si es un alias 1:1 sin decisión, sobra.

```ts
// src/tokens/components.ts
export const componentTokens = {
  // Button — la aritmética de altura del theme actual (fieldContentHeight + 2×paddingY + 2px)
  // se reemplaza por min-height explícito + flex centering. Mismos resultados: 34/42/50.
  'button-height-sm':'34px', 'button-height-md':'42px', 'button-height-lg':'50px',
  'button-px-sm':'12px',     'button-px-md':'16px',     'button-px-lg':'20px',
  'button-gap':'8px',
  'button-radius':'var(--consus-radius-md)',
  'button-font-sm':'var(--consus-text-xs)',
  'button-font-md':'var(--consus-text-sm)',
  'button-font-lg':'var(--consus-text-md)',

  // Field (input / select / textarea) — misma altura que Button por construcción,
  // ahora por token compartido en vez de por coincidencia de paddingY.
  'field-height-sm':'var(--consus-button-height-sm)',
  'field-height-md':'var(--consus-button-height-md)',
  'field-height-lg':'var(--consus-button-height-lg)',
  'field-px':'12px',
  'field-bg':'var(--consus-bg-surface)',
  'field-border':'var(--consus-border-default)',
  'field-border-hover':'var(--consus-border-strong)',
  'field-border-focus':'var(--consus-border-focus)',
  'field-border-invalid':'var(--consus-border-danger)',
  'field-placeholder':'var(--consus-fg-subtle)',
  'field-icon-inset':'12px',
  'field-icon-size':'16px',

  // Control (checkbox / radio / switch)
  'control-size-sm':'16px', 'control-size-md':'20px', 'control-size-lg':'24px',
  'control-radius':'var(--consus-radius-sm)',
  'switch-track-w':'40px', 'switch-track-h':'24px', 'switch-thumb':'20px',

  // Badge / Tag
  'badge-px':'8px', 'badge-py':'2px',
  'badge-radius':'var(--consus-radius-full)',
  'badge-font':'var(--consus-text-xs)',

  // Tooltip
  'tooltip-bg':'var(--consus-bg-inverse)',
  'tooltip-fg':'var(--consus-fg-inverse)',
  'tooltip-max-w':'260px',
} as const
```

---

## 5. Emisión: de TS a CSS custom properties

```ts
// src/tokens/emit.ts
import { createGlobalStyle, css } from 'styled-components'
import { semanticLight } from './semantic.light'
import { semanticDark } from './semantic.dark'
import { componentTokens } from './components'
import { space, fontSize, radius, duration, easing, zIndex } from './primitives'

const toVars = (obj: Record<string, string | number>) =>
  Object.entries(obj).map(([k, v]) => `--consus-${k}: ${v};`).join('\n')

const scale = (prefix: string, obj: Record<string, string | number>) =>
  Object.entries(obj).map(([k, v]) => `--consus-${prefix}-${k}: ${v};`).join('\n')

export const ConsusTokens = createGlobalStyle`
  :root {
    color-scheme: light;
    ${toVars(semanticLight)}
    ${toVars(componentTokens)}
    ${scale('space',  space)}
    ${scale('text',   fontSize)}
    ${scale('radius', radius)}
    ${scale('dur',    duration)}
    ${scale('ease',   easing)}
    ${scale('z',      zIndex)}
  }

  /* Dark por preferencia del sistema… */
  @media (prefers-color-scheme: dark) {
    :root:not([data-theme='light']) {
      color-scheme: dark;
      ${toVars(semanticDark)}
    }
  }

  /* …y dark por elección explícita del usuario, que siempre gana. */
  :root[data-theme='dark'] {
    color-scheme: dark;
    ${toVars(semanticDark)}
  }

  /* Sub-árbol con modo forzado: <div data-theme="dark"> dentro de una página clara. */
  [data-theme='dark'] { ${toVars(semanticDark)} }
  [data-theme='light'] { ${toVars(semanticLight)} }

  @media (prefers-reduced-motion: reduce) {
    :root {
      --consus-dur-fast: 0ms;   --consus-dur-normal: 0ms;
      --consus-dur-slow: 0ms;   --consus-dur-slower: 0ms;
    }
    *, *::before, *::after {
      animation-duration: 1ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 1ms !important;
      scroll-behavior: auto !important;
    }
  }
`
```

Se monta dentro de `ConsusGlobalStyles`, **antes** que el resto:

```tsx
export const ConsusGlobalStyles = () => (
  <>
    <ConsusTokens />        {/* ← nuevo, primero */}
    <GlobalStyles />
    <ModalGlobalStyles />
    <DatePickerGlobalStyles />
    <TypeaheadGlobalStyles />
    <ToastGlobalStyles />
  </>
)
```

`color-scheme` no es decorativo: hace que los scrollbars, los controles nativos y el
autofill del navegador cambien de modo solos. Es una línea que ahorra mucho CSS defensivo.

---

## 6. El facade: `theme` sigue existiendo

Esta es la pieza que hace la migración no-destructiva. El objeto `ConsusTheme` mantiene su
forma exacta; solo cambian los valores.

```ts
// src/tokens/theme.facade.ts
import type { ConsusTheme } from '../styles/theme.interface'

const v = (name: string) => `var(--consus-${name})`

/** Construye el `ColorScale` legacy apuntando a variables CSS. */
const scaleOf = (intent: string) => ({
  lightest: v(`${intent}-100`), lighten: v(`${intent}-200`), light: v(`${intent}-400`),
  normal:   v(`${intent}-600`), dark:    v(`${intent}-700`),
  darken:   v(`${intent}-800`), darkest: v(`${intent}-900`),
})

export const consusTheme = {
  colors: {
    text:       v('fg-default'),
    textButton: v('fg-on-solid'),
    body:       v('bg-canvas'),
    border:     v('border-default'),
    disabled:   v('bg-disabled'),
    tag:        v('bg-neutral-soft'),      // ← corrige el contraste 1.2:1 de hoy
    primary: scaleOf('blue'),
    success: scaleOf('green'),
    error:   scaleOf('red'),
    warn:    scaleOf('amber'),
    info:    scaleOf('cyan'),
    gray: {
      white: v('slate-0'), lightest: v('slate-50'), lighten: v('slate-200'),
      light: v('slate-300'), normal: v('slate-400'), dark: v('slate-500'),
      darken: v('slate-600'), darkest: v('slate-800'), black: v('slate-900'),
    },
    card:   { background: v('bg-surface') },
    inputs: { placeholder: v('field-placeholder'), border: v('field-border'), disabled: v('bg-disabled') },
    // …resto del contrato sin cambios de forma
  },
  // Numéricos: se mantienen como number en v5 (los 145 sitios `}px` siguen andando).
  // Se agrega `fluid` en paralelo para la migración progresiva.
  font: {
    family: v('font-family'),
    size:  { xxs:10, xs:12, sm:14, md:16, lg:20, xlg:24, xxlg:32, xxxlg:40 }, // @deprecated
    fluid: { xxs:v('text-xxs'), xs:v('text-xs'), sm:v('text-sm'), md:v('text-md'),
             lg:v('text-lg'), xlg:v('text-xlg'), xxlg:v('text-xxlg'), xxxlg:v('text-xxxlg') },
    weight: { bold:700, semiBold:600, regular:400, light:300 },
  },
  spacing: { xxs:2, xs:4, sm:8, md:12, lg:16, xlg:24, x1:32, x2:48, x3:64, x4:96 },
  boxShadow: v('shadow-2'),
  transitionDuration: v('dur-normal'),
  border: `1px solid ${v('border-default')}`,
  borderRadius: 6,
  // …
} satisfies ConsusTheme
```

**Restricción que introduce el facade:** `polished` deja de funcionar sobre estos valores.
Es intencional. Los 21 call-sites se resuelven así:

| Uso actual | Reemplazo |
| --- | --- |
| `adjustHue(347, color)` en `Button:hover` | `var(--consus-bg-{intent}-solid-hover)` |
| `darken(0.1, color)` en `Tag:hover` | `var(--consus-bg-{intent}-soft-hover)` |
| `lighten(0.2, color)` en anillo de foco | `var(--consus-focus-ring-color)` + `outline-offset` |
| Mezcla genuinamente dinámica | `color-mix(in oklab, var(--x) 80%, black)` — nativo, funciona sobre `var()` |

---

## 7. API de cambio de modo

```tsx
// src/hooks/useColorScheme.ts
export type ColorScheme = 'light' | 'dark' | 'system'

export const useColorScheme = (): [ColorScheme, (s: ColorScheme) => void] => {
  const [scheme, setScheme] = useState<ColorScheme>(
    () => (localStorage.getItem('consus-color-scheme') as ColorScheme) ?? 'system',
  )

  useEffect(() => {
    const root = document.documentElement
    if (scheme === 'system') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', scheme)
    localStorage.setItem('consus-color-scheme', scheme)
  }, [scheme])

  return [scheme, setScheme]
}
```

Sin `ThemeProvider` nuevo, sin re-render, sin FOUC (se agrega un script inline de 3 líneas en
el `<head>` para aplicar el atributo antes del primer paint). Los global styles de toast,
datepicker y typeahead cambian de modo automáticamente porque leen las mismas variables.

---

## 8. Checklist de la fase 1

- [ ] `src/tokens/` con las 3 capas + `emit.ts` + `theme.facade.ts`
- [ ] `ConsusTokens` montado primero en `ConsusGlobalStyles`
- [ ] `theme.default.ts` reexporta el facade (compat total)
- [ ] 21 call-sites de `polished` reemplazados; `polished` sale de `dependencies`
- [ ] 23 hex hardcodeados en `src/components/` reemplazados por tokens
- [ ] Test de contraste sobre los pares `soft`/`solid` de los 6 intents, en ambos modos
- [ ] Toggle de modo en el toolbar de Storybook
- [ ] `theme.fields.test.ts` extendido: light y dark exponen el mismo set de claves
