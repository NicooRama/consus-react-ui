# Cómo customiza el consumidor

> Estado: refleja el código a 2026-08-01, después de sacar styled-components y
> el objeto `consusTheme`.

Toda la customización es **CSS custom properties**. No hay provider, no hay
objeto de theme, no hace falta React.

```tsx
import '@consus/react-ui/styles.css'   // el único requisito
```

---

## 1. Las cuatro capas

Se customiza eligiendo **en qué capa intervenir**. Cuanto más abajo, más se
propaga.

| Capa | Ejemplo | Cuántos tokens hay | Cuándo tocarla |
| --- | --- | --- | --- |
| 1 · Pintura | `--consus-blue-600` | 6 rampas × 11 pasos | Casi nunca |
| 2 · Rol → rampa | `--consus-brand-600` | 67 | **Rebrand** |
| 3 · Semántica | `--consus-bg-brand-solid` | 75 | Ajuste puntual |
| 4 · Componente | `--consus-button-px-md` | 37 | Detalle de un control |

La regla: **cada capa apunta a la de abajo**, nunca se saltea.

```
bg-brand-solid → --consus-bg-brand-solid → --consus-brand-600 → --consus-blue-600 → #1f6fd6
   tu código          rol semántico          asignación de rol      pintura         valor
```

---

## 2. Rebrand — el caso más común

La marca es verde. Se reasigna qué rampa juega el rol de marca:

```css
/* app.css, después de importar styles.css */
:root {
  --consus-brand-50:  var(--consus-green-50);
  --consus-brand-100: var(--consus-green-100);
  --consus-brand-200: var(--consus-green-200);
  --consus-brand-300: var(--consus-green-300);
  --consus-brand-400: var(--consus-green-400);
  --consus-brand-500: var(--consus-green-500);
  --consus-brand-600: var(--consus-green-600);
  --consus-brand-700: var(--consus-green-700);
  --consus-brand-800: var(--consus-green-800);
  --consus-brand-900: var(--consus-green-900);
  --consus-brand-950: var(--consus-green-950);
}
```

Eso cambia **14 tokens semánticos** en los dos modos, sin tocar componentes:
`bg-brand-solid`, `-solid-hover`, `-solid-active`, `-soft`, `-soft-hover`,
`-plain-hover`, `fg-brand`, `border-brand`, `focus-ring-color` y los cinco
`nav-*` del sidebar y el header.

El azul sigue existiendo como pintura, disponible para otro rol.

### Con un color propio

Si la marca no está en ninguna rampa, se define la rampa entera:

```css
:root {
  --consus-brand-50:  #fdf2f8;
  --consus-brand-100: #fce7f3;
  /* … */
  --consus-brand-600: #e2007a;
  --consus-brand-700: #be185d;
  /* … */
}
```

> **Calibrá los pasos.** Dos invariantes hacen seguras las variantes `soft` y
> `solid`: texto `{700}` sobre fondo `{100}` ≥ 4.5:1, y texto blanco sobre fondo
> `{600}` ≥ 4.5:1. Si tu rampa no las cumple, los componentes van a quedar por
> debajo de AA.

---

## 3. Ajuste puntual

Un solo rol, sin tocar la rampa:

```css
:root {
  --consus-bg-canvas: #fafafa;          /* fondo de la app */
  --consus-radius-md: 10px;             /* esquinas más redondas */
  --consus-font-sans: 'Inter Variable', sans-serif;
}
```

O el detalle de un control:

```css
:root {
  --consus-control-h-md: 44px;          /* campos y botones más altos */
  --consus-button-px-md: 20px;
  --consus-field-border-focus: #e2007a;
}
```

`--consus-control-h-*` lo comparten `Button`, `Input` y `Select`, así que los
tres siguen alineados en altura por construcción.

---

## 4. Modo claro / oscuro

Un atributo en `<html>`. **Sin re-render**: los global styles de terceros
(datepicker, typeahead, toast) siguen la misma cascada.

```tsx
import { useColorScheme } from '@consus/react-ui'

const { scheme, resolved, setScheme, toggle } = useColorScheme()
// scheme:   'light' | 'dark' | 'system'
// resolved: 'light' | 'dark'  ← 'system' ya resuelto
```

Sin el atributo se respeta `prefers-color-scheme`; una elección explícita del
usuario siempre gana.

### Evitar el flash en SSR

Un script inline en el `<head>`, antes de cualquier CSS:

```tsx
import { colorSchemeBootstrapScript } from '@consus/react-ui'

<script dangerouslySetInnerHTML={{ __html: colorSchemeBootstrapScript }} />
```

### Islas de modo

`data-theme` funciona en cualquier sub-árbol, no solo en `<html>`:

```html
<div data-theme="dark">…</div>   <!-- panel oscuro en una página clara -->
```

---

## 5. Scoping por sección o por tenant

Los overrides son CSS, así que se scopean con cualquier selector:

```css
.tenant-acme { --consus-brand-600: #e2007a; }
.tenant-globex { --consus-brand-600: #0a7; }
```

```html
<section class="tenant-acme"> … </section>
```

Como no hay JavaScript involucrado, el backend puede servir el bloque de
variables por tenant en un `<style>` y no hace falta rebuildear nada.

---

## 6. Consumidores que usan Tailwind

Se mapean los tokens al `@theme` propio y quedan sincronizados, incluido el
cambio de modo — ambos leen la misma variable:

```css
@import "tailwindcss";
@import "@consus/react-ui/styles.css";

@theme {
  --color-brand:   var(--consus-bg-brand-solid);
  --color-surface: var(--consus-bg-surface);
  --radius-md:     var(--consus-radius-md);
}
```

Desde ahí, `bg-brand` en tu código tiene exactamente el mismo valor que los
componentes de Consus.

---

## 7. Leer un token desde JavaScript

Charts, `<canvas>`, `<meta name="theme-color">`: necesitan un color real, no un
`var()`.

```tsx
import { resolveToken, useTokenValue } from '@consus/react-ui'

resolveToken('bg-brand-solid')        // '#1f6fd6' en claro, '#357edb' en oscuro
const barColor = useTokenValue('bg-brand-solid')   // además reacciona al cambio de modo
```

Sin `useTokenValue`, los gráficos de un dashboard se quedan con los colores del
modo claro al pasar a oscuro. Es el caso que aparece siempre.

---

## 8. Lo que NO se hace

**No hay `ThemeProvider` ni objeto de theme.** `consusTheme`, `ConsusTheme`,
`ThemeColorIndex`, `resolveColor` y `getIn` se eliminaron en v5. Si venís de v4:

| v4 | v5 |
| --- | --- |
| `<ThemeProvider theme={consusTheme}>` | nada — solo importar `styles.css` |
| `color="primary.normal"` | `intent="brand"` |
| `color="error.normal"` | `intent="danger"` |
| `color="warn.normal"` | `intent="warning"` |
| `color="gray.darken"` | `intent="neutral"` |
| `theme.colors.primary.normal` (en tu CSS) | `var(--consus-bg-brand-solid)` |
| `darken(0.1, x)` de polished | `color-mix(in oklab, var(--x) 90%, black)` |

**No escribas `--consus-blue-*` en tu código.** Igual que dentro de la librería:
si estás nombrando una pintura fuera de la capa de asignación de rol, es un bug.
El nombre que buscás es `--consus-bg-brand-solid`.
