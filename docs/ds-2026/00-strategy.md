# Consus DS 2026 — Estrategia de rediseño

> Rama: `new-design-system` · Target: `@consus/react-ui` v5.0.0
> Estado actual auditado: 79 componentes, 168 call-sites de color, 145 de spacing, 21 llamadas a `polished`.

> **⚠️ Actualización — ver [ADR-001](./04-decision-motor-de-estilos.md).**
> Este documento asumía styled-components como motor. En marzo de 2025 el proyecto entró en
> **modo mantenimiento** y su mantenedor desaconseja adoptarlo en proyectos nuevos. El ADR-001
> decide migrar a **vanilla-extract**.
> Nada de la arquitectura de tokens cambia: las custom properties desacoplan tokens de motor,
> así que **la fase 1 se ejecuta igual**. Lo que cambia es la sintaxis de autoría de las fases 3–5.

---

## 1. Diagnóstico (lo que la auditoría del código encontró)

No es una crítica al trabajo previo: la migración a TS estricto + styled-components v6 dejó
una base sana. Los problemas son de **arquitectura de tokens**, no de calidad de código.

### 1.1 El tema es un objeto JS, no CSS

`theme.colors.primary.normal` → `'#1f6fd6'`, interpolado dentro del CSS en tiempo de render.
Consecuencias medibles:

| Consecuencia | Detalle |
| --- | --- |
| Dark mode imposible sin re-render total | Cambiar de tema exige un objeto nuevo + re-render del árbol completo; styled-components regenera todas las clases |
| Los global styles de terceros quedan afuera | `ToastGlobalStyles`, `DatePickerGlobalStyles`, `TypeaheadGlobalStyles` no pueden reaccionar a un cambio de modo |
| FOUC en SSR | El color no existe hasta que React hidrata |
| El consumidor no puede sobreescribir puntualmente | No hay superficie CSS pública; o reemplaza el theme entero o nada |

**Verificado:** cero ocurrencias de `--consus-*`, `data-theme` y `prefers-color-scheme` en `src/`.

### 1.2 No hay capa semántica

`ColorScale { darkest … lightest }` son **primitivas disfrazadas de semánticas**. `primary.normal`
describe *qué color es*, no *para qué sirve*. Por eso:

- `ThemeColorIndex` deja pasar cualquier token a cualquier prop: `<Button color="gray.lightest">`
  compila y produce blanco sobre blanco. El sistema de tipos valida la *forma*, no la *intención*.
- El intent destructivo se expresa como `color="error.normal"` — se confunde paleta con semántica,
  y ningún consumidor puede saber cuál es "el rojo correcto de un botón destructivo".
- Los estados interactivos se **calculan**: `adjustHue(347, color)` para el hover del `Button`
  (rota el matiz 347°, no oscurece — es un desplazamiento cromático arbitrario), `darken(0.1, …)`
  en `Tag`. 21 call-sites de `polished` = 21 colores que no existen en ninguna paleta y que
  **no se pueden invertir en dark mode**.

### 1.3 Accesibilidad por debajo de WCAG 2.2 AA

| Hallazgo | Componente | Criterio |
| --- | --- | --- |
| 12 usos de `&:focus` en lugar de `:focus-visible` → anillo visible al click de mouse | global | 2.4.7 / ruido visual |
| `opacity: 0.5` como estado disabled → contraste ~2.3:1 | `Button` | 1.4.11 |
| `<button>` con `<div onClick>` anidados, sin `role="checkbox"` ni `aria-checked` | `Checkbox` | 4.1.2 (fallo crítico) |
| Caja de 17×17 px, sin `indeterminate` | `Checkbox` | 2.5.8 (mín. 24×24) |
| Texto blanco sobre `colors.tag` (`#eef1f6`) → contraste 1.2:1 | `Tag` | 1.4.3 (fallo crítico) |
| `box-shadow: 0 0 0 2px black` y `#ccc` / `#9e9e9e` hardcodeados | `Switch` | 1.4.11 + rompe dark mode |
| Tooltip sin `aria-describedby`, sin trigger por foco, sin Escape ni hover-bridge | `WithTooltip` | 1.4.13 |
| `variant` / `size` se filtran al DOM (no son transient) → warning de React | `Badge` | viola la regla 4 de `MIGRATION_PATTERN.md` |
| Sin `prefers-reduced-motion` en toda la librería | global | 2.3.3 |
| Ningún target táctil llega a 44×44 (`sm` = 34px) | atómicos | 2.5.8 |

### 1.4 Layout atado al viewport, no al contenedor

`mobileMediaQuery` es el único mecanismo responsive. `Button` fuerza `width: 100%` bajo 768px:
un botón dentro de una toolbar angosta en desktop no se adapta, y uno dentro de un modal ancho
en mobile se estira sin motivo. Cero `@container` en el código.

---

## 2. Estrategia — 6 fases

El orden no es negociable: cada fase depende de la anterior. Las fases 1–2 son las que
desbloquean todo lo demás.

### Fase 1 — Fundación de tokens (sin tocar un solo componente)

Crear `src/tokens/` con las tres capas y emitir las semánticas como CSS custom properties
desde `ConsusGlobalStyles`. **El objeto `theme` sigue existiendo con la misma forma**, pero sus
valores de color pasan a ser strings `var(--consus-…)`.

> **El hallazgo que hace esto barato:** los 168 call-sites de color usan el token *pelado*
> (`color: ${theme.colors.text}`), sin sufijo. Si `theme.colors.text` devuelve
> `'var(--consus-fg-default)'` en vez de `'#2b2f36'`, **los 168 siguen compilando y funcionando
> sin tocar una línea.** Spacing y font-size sí llevan `}px` (145 + 18 sitios) y por eso se
> migran después, en la fase 5.

Costo real de esta fase: reemplazar las 21 llamadas a `polished` por tokens explícitos —
`darken()` no opera sobre `var()`. Eso no es un daño colateral, es exactamente la corrección
que el sistema necesitaba.

**Salida:** dark mode funcionando con `<html data-theme="dark">`, sin re-render, incluidos los
global styles de terceros. Cero cambios para el consumidor.

### Fase 2 — Primitivas transversales

Antes de tocar componentes, resolver de una vez lo que hoy está repetido y mal en 79 lugares:

- `focusRing` — mixin único `:focus-visible` con `outline` + `outline-offset` (no `box-shadow`,
  que se recorta con `overflow: hidden`).
- `touchTarget` — pseudo-elemento que expande el área táctil a 44×44 bajo `(pointer: coarse)`
  **sin alterar el layout**.
- `motion` — duraciones/easings tokenizados + `@media (prefers-reduced-motion: reduce)` global.
- `visuallyHidden` — para labels de controles nativos.
- `useControllableState` — hook que elimina el bug de estado duplicado que hoy tienen
  `Checkbox` (y otros): `useState(checked)` + `useEffect` sincronizador pierde updates.

### Fase 3 — Atómicos (documento `02-atoms.md`)

Button · Input/Field · Checkbox · Radio · Switch · Badge · Tag · Tooltip.
Regla de oro: **todo control de selección pasa a input nativo visualmente oculto + hermano
estilizado.** Elimina de raíz los fallos 4.1.2, aporta participación en formularios,
`indeterminate`, autofill y soporte de lector de pantalla gratis.

### Fase 4 — Moleculares y organismos

Card · Select/Dropdown · Modal · Toast · Tabs/Nav · DataTable · FormGroup · EmptyState.
Aquí entran `@container` en serio (Card y DataTable son los casos que más lo piden) y el
patrón de validación en tiempo real con `aria-live`.

### Fase 5 — Codemod de spacing y tipografía fluida

Recién acá se rompen los `${theme.spacing.md}px`. Se hace con codemod (jscodeshift) sobre
los 145 + 18 sitios, y se introduce `clamp()` para la escala tipográfica. Se separa de la
fase 1 a propósito: es la única fase con riesgo de regresión visual masiva, y conviene que
llegue con el resto del sistema ya estabilizado y con snapshots de Storybook como red.

### Fase 6 — Gobernanza

- Test de contraste automatizado sobre los pares semánticos (falla el CI si un par baja de 4.5:1).
- `eslint` rule que prohíbe hex literales y `polished` dentro de `src/components/`.
- `@storybook/addon-a11y` en CI.
- Snapshot de la superficie de tokens: agregar/renombrar un token semántico requiere changeset.

---

## 3. Compatibilidad y versionado

El README promete "drop-in replacement". Se respeta:

| Cambio | Trato |
| --- | --- |
| `theme.colors.*` devuelve `var()` en vez de hex | Transparente. Solo rompe si el consumidor pasa el valor a `polished`. Documentado en el changelog. |
| `ColorScale { darkest…lightest }` | **Se mantiene**, redefinido como alias derivado de la rampa numérica (`normal` → `600`, `dark` → `700`, …). |
| Props viejas (`color="error.normal"`, `variant="tertiary"`) | Siguen funcionando vía shim con `@deprecated` en el JSDoc. Se eliminan en v6. |
| Props nuevas (`intent`, `emphasis`) | Aditivas. |
| `Button` con `width:100%` en mobile | **Se elimina** — pasa a `fullWidth` explícito. Es el único breaking visual de la fase 3, y es intencional. |

Versión objetivo: **v5.0.0**, con `MIGRATION_v5.md`.

---

## 4. Qué necesito que decidas antes de escribir código

1. **¿Vamos a CSS custom properties?** Es la decisión estructural. Sin esto no hay dark mode real
   y las fases 3–6 se construyen sobre arena. Mi recomendación: sí, y es más barato de lo que parece
   (ver el hallazgo de la fase 1).
2. **¿`intent` + `emphasis` reemplaza a `color` + `variant`?** Recomiendo sí, con shim de compat.
   Es lo que convierte al sistema de tipos en un guardarraíl real en vez de un autocompletado.
3. **¿Eliminamos `rc-switch`?** Recomiendo sí: son ~150 líneas de números mágicos y colores
   hardcodeados para algo que hoy se resuelve con un input nativo y 40 líneas.
4. **¿La fase 5 (codemod de spacing) entra en v5 o queda para v5.1?** Recomiendo v5.1 — aísla
   el riesgo visual.
