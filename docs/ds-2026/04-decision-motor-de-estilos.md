# ADR-001 — Motor de estilos de `@consus/react-ui` v5

**Estado:** ⚠️ **superado — ver §8** · **Fecha:** 2026-07-30
**Recomendación original:** CSS custom properties como sustrato de tokens + **vanilla-extract**
como motor, reemplazando styled-components.
**Decisión tomada:** CSS custom properties + **Tailwind v4**. Ver §8.

---

## 1. Contexto: el dato que reencuadra todo

El 17 de marzo de 2025, el mantenedor de styled-components (Evan Jacobs) anunció que el
proyecto entra en **modo mantenimiento**. Textual:

> *"For new projects, I would not recommend adopting styled-components."*

Alcance de "mantenimiento": no se agregan features; solo bugs críticos y parches de seguridad,
y por tiempo limitado.

Motivos declarados, los tres relevantes para esta librería:

1. **No funciona en React Server Components** sin `'use client'`. Toda app consumidora que
   adopte el App Router de Next convierte cada componente Consus en client component, y arrastra
   el árbol entero al cliente.
2. **CSS-in-JS en runtime pelea con el rendering concurrente** de React. La generación dinámica
   de estilos durante el render agrega overhead y produce inconsistencias en modo concurrente.
3. **El CSS nativo ya tiene** variables, nesting, `color-mix()`, container queries — lo que
   justificaba el CSS-in-JS en 2018 hoy es plataforma.

Esto invalida el encuadre de los documentos 00–03, que asumían styled-components como dado.
El eje real no era "CSS vars vs Tailwind": era **el motor**.

---

## 2. Qué se decide y qué no

Hay que separar dos capas que se venían discutiendo mezcladas:

| Capa | Decisión | Vida útil |
| --- | --- | --- |
| **Tokens** (3 tiers → CSS custom properties) | Ya decidida en `01-tokens.md`. **No cambia.** | Décadas. Es plataforma web, no una librería. |
| **Motor de estilos** (cómo se escribe el CSS) | Es lo que decide este ADR. | ~5 años. Es la pieza reemplazable. |

**Punto central:** las custom properties **desacoplan** ambas capas. El trabajo de tokens vale
lo mismo con styled-components, vanilla-extract, Tailwind o CSS a mano. Por eso la fase 1 se
hace igual sin importar qué se elija acá — y por eso esta decisión no bloquea el arranque.

---

## 3. Opciones evaluadas

Criterio rector, específico de una **librería publicada** (no de una app):

> El consumidor debe poder instalar y usar la librería **sin configurar nada**. Ni un plugin
> de build, ni un preset, ni un scanner. Hoy eso se cumple: se importa el JS y un `.css`.

| Opción | Runtime | RSC | Config en el consumidor | Type-safety de tokens | Veredicto |
| --- | --- | --- | --- | --- | --- |
| **Seguir en styled-components** | Sí | ✗ | Ninguna | Buena (la augmentation actual) | ✗ Mantenimiento; el problema se agranda con el tiempo |
| **Emotion** | Sí | ✗ | Ninguna | Media | ✗ Mismo problema estructural, sin ser la opción con más tracción |
| **Tailwind v4** | No | ✓ | **Alta** — instalar Tailwind, preset, `@source` a `node_modules` | ✗ `className` es string | ✗ Traslada toolchain; pierde el motivo del rebuild |
| **CSS Modules** | No | ✓ | Ninguna | ✗ sin tooling extra | ~ Durable y sin lock-in, pero se pierde el tipado |
| **Panda CSS** | No | ✓ | Ninguna (compila en tu build) | Buena | ~ Muy válida; más pesada y orientada a apps |
| **vanilla-extract** | **No** | **✓** | **Ninguna** | **Excelente** | **✓ Elegida** |

Notas sobre las descartadas fuertes:

- **Tailwind** no es mala tecnología; es mala *para publicar una librería*. Con v4 el consumidor
  debe declarar `@source` apuntando a `node_modules/@consus/react-ui` (el escaneo automático
  excluye `node_modules`). Si no usa Tailwind, se lo estás imponiendo. Y la alternativa —
  shippear CSS precompilado — anula el purge, que es justo lo que tu build multi-entry optimiza.
- **Panda CSS** es la segunda opción real y sería defendible (Chakra v3 la adoptó por debajo).
  Se descarta por ser una abstracción más grande, con más codegen, y diseñada pensando en apps.

---

## 4. Por qué vanilla-extract, específicamente para este repo

### 4.1 Preserva la razón por la que existe este rebuild

El README declara el objetivo: *"first-class IDE autocomplete as a primary goal"*, y
`MIGRATION_PATTERN.md` construye siete reglas alrededor del tipado estricto.

vanilla-extract es **CSS en TypeScript**. Un token inexistente es un error de compilación, no un
`undefined` que renderiza `background: ;`. Tailwind haría exactamente lo contrario:
`className="bg-blue-600"` es un string sin verificar. **Migrar a Tailwind tiraría el motivo del
rebuild anterior.** vanilla-extract lo conserva y lo endurece.

### 4.2 `createThemeContract` *es* la arquitectura de 3 capas

No hay que construir el sistema de tokens del documento `01-tokens.md` a mano: es la API nativa
de la herramienta, y emite custom properties.

```ts
// src/tokens/contract.css.ts
import { createThemeContract, createTheme } from '@vanilla-extract/css'

/** Tier 2 — el contrato. Define QUÉ tokens existen. Los valores son null a propósito. */
export const tokens = createThemeContract({
  bg:     { canvas: null, surface: null, brandSolid: null, brandSolidHover: null, brandSoft: null },
  fg:     { default: null, muted: null, onSolid: null, brand: null, disabled: null },
  border: { default: null, strong: null, focus: null },
  space:  { 1: null, 2: null, 3: null, 4: null, 5: null },
  radius: { sm: null, md: null, lg: null, full: null },
})

/** Tier 1 → Tier 2, modo claro. TypeScript exige que estén TODAS las claves del contrato. */
export const lightTheme = createTheme(tokens, {
  bg:     { canvas: palette.slate[100], surface: palette.slate[0],
            brandSolid: palette.blue[600], brandSolidHover: palette.blue[700],
            brandSoft: palette.blue[100] },
  fg:     { default: palette.slate[800], muted: palette.slate[600],
            onSolid: palette.slate[0], brand: palette.blue[700], disabled: palette.slate[400] },
  border: { default: palette.slate[300], strong: palette.slate[400], focus: palette.blue[600] },
  space:  { 1: '2px', 2: '4px', 3: '8px', 4: '12px', 5: '16px' },
  radius: { sm: '4px', md: '6px', lg: '10px', full: '9999px' },
})

/** Modo oscuro. Si falta una clave, NO COMPILA. */
export const darkTheme = createTheme(tokens, { /* … */ })
```

Ese último punto resuelve por construcción el ítem que en `01-tokens.md` era un test manual
(*"light y dark exponen el mismo set de claves"*). Pasa a ser un error de tipo.

Y `tokens.bg.brandSolid` compila literalmente a `var(--bg-brandSolid__1a2b3c)`. **El resultado
es el mismo CSS custom property del documento 01** — con nombres estables si se configura
`identifiers: 'debug'`, o con nombres explícitos vía `createGlobalThemeContract`, que es lo que
conviene acá para que el consumidor pueda pisarlos por nombre (`--consus-bg-brand-solid`).

### 4.3 Variantes tipadas con `recipes`

Reemplaza el `variantCss()` con `switch` del documento `02-atoms.md`:

```ts
// src/components/button/button.css.ts
import { recipe } from '@vanilla-extract/recipes'
import { tokens } from '../../tokens/contract.css'

export const button = recipe({
  base: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    gap: tokens.space[3],
    borderRadius: tokens.radius.md,
    ':focus-visible': { outline: `2px solid ${tokens.border.focus}`, outlineOffset: '2px' },
    '@media': { '(pointer: coarse)': { /* touchTarget */ } },
  },
  variants: {
    intent:  { brand: {}, danger: {}, neutral: {}, success: {}, warning: {} },
    variant: { solid: {}, outline: {}, ghost: {}, link: {} },
    size:    { sm: { minHeight: '34px' }, md: { minHeight: '42px' }, lg: { minHeight: '50px' } },
  },
  // Las combinaciones intent × variant se generan; el tipo de `button()` sale solo.
  compoundVariants: [ /* … */ ],
  defaultVariants: { intent: 'brand', variant: 'solid', size: 'md' },
})

export type ButtonVariants = RecipeVariants<typeof button>   // ← tipo derivado, no escrito a mano
```

En el componente:

```tsx
<button className={button({ intent, variant, size })} />
```

Cero runtime: en producción eso es un string de clases ya calculado.

### 4.4 El consumidor no configura nada

vanilla-extract compila **en tu build**, no en el del consumidor. La salida es:

- JS con nombres de clase (strings estáticos)
- un `.css` plano

Que es exactamente lo que `vite.config.ts` ya produce hoy (`cssCodeSplit: false` →
`consus-ui.css`). **El contrato de instalación del consumidor no cambia:** importa el componente
y el `styles.css`. Sin plugin, sin preset, sin scanner.

Es la diferencia decisiva contra Tailwind, y aplica igual si el consumidor usa Vite, Next,
Webpack, Remix o Rspack.

### 4.5 Efectos secundarios que se resuelven solos

- **RSC:** al no haber runtime, los componentes sin estado dejan de necesitar `'use client'`.
- **Sin FOUC en SSR:** el CSS es un archivo estático, existe antes de que React hidrate.
- **Bundle:** desaparece el runtime de styled-components (~12 kB gzip) y la serialización de
  estilos en cada render.
- **`polished` se va igual:** ya estaba previsto (21 call-sites), reemplazado por `color-mix()`.

---

## 5. Lo que NO cambia

Importante, porque acota el trabajo real:

- **`01-tokens.md` se mantiene íntegro.** Las 3 capas, las rampas 50–950, las reglas de inversión
  light/dark, la nomenclatura. Cambia *quién emite* las custom properties (`createGlobalTheme`
  en vez de `createGlobalStyle`), no cuáles son.
- **`02-atoms.md` se mantiene ~90%.** El CSS es el mismo; cambia la sintaxis de autoría. Las
  matrices de estados, las props, y **todas** las reglas de accesibilidad son idénticas.
- **`03-theming-consumers.md` se mantiene.** Los 4 niveles de customización siguen funcionando,
  porque la salida sigue siendo custom properties. Con `createGlobalThemeContract` se fijan los
  nombres (`--consus-bg-brand-solid`) para que el nivel 1 (CSS puro) siga siendo posible.
- **La API pública de los componentes.** Props, nombres, tipos exportados: sin cambios.
- **El build multi-entry de Vite** y el tree-shaking por componente.

Lo que se reescribe es **la capa de estilos de 79 componentes**: `styled.div\`…\`` pasa a
`.css.ts` + `className`. Es mecánico y en gran medida asistible, pero es volumen real.

---

## 6. Plan de migración incremental

Esta es la parte que hace que "reestructurar todo" no sea un big bang. **Las custom properties
permiten que ambos motores convivan**: un `Button` en vanilla-extract y una `Card` en
styled-components leen `var(--consus-bg-brand-solid)` y se ven idénticos.

| Fase | Contenido | Estado de la librería |
| --- | --- | --- |
| **1** | Tokens → custom properties vía `createGlobalTheme`. styled-components sigue leyéndolos por el facade. | Funciona. Dark mode listo. |
| **2** | Primitivas transversales en `.css.ts` (focusRing, touchTarget, …) | Funciona |
| **3** | Atómicos migrados a vanilla-extract (8 componentes) | Funciona. Motores mezclados. |
| **4** | Moleculares y organismos | Funciona |
| **5** | Resto de los 79 + baja de styled-components de `peerDependencies` | Funciona |
| **6** | Gobernanza: test de contraste, lint anti-hex, a11y en CI | — |

**La librería compila, testea y publica en cada fase.** Se puede parar en la 3 y quedarse ahí un
trimestre sin nada roto.

Riesgo principal a vigilar: hay componentes acoplados a CSS de terceros
(`react-datepicker`, `react-toastify`, `react-tooltip`, `typeahead`) que hoy se estilan con
`createGlobalStyle`. vanilla-extract tiene `globalStyle()` para eso, pero esos cuatro conviene
migrarlos al final, juntos, y con capturas de Storybook como referencia.

---

## 7. Consecuencias

**Positivas:** salida de una dependencia en mantenimiento; compatibilidad con RSC; cero runtime
de estilos; tipado de tokens verificado en compilación; contrato light/dark garantizado por el
compilador; el consumidor sigue sin configurar nada.

**Negativas:** reescritura de la capa de estilos de 79 componentes; el equipo aprende `.css.ts`
(la curva es baja — es CSS en objetos, similar a lo que ya se escribe); vanilla-extract requiere
plugin de Vite **en este repo** (no en el del consumidor); estilos dinámicos por prop dejan de
ser interpolación libre y pasan a variantes declaradas o a inline CSS vars — lo cual es una
restricción sana, pero es un cambio de mentalidad.

**Alternativa si se quiere minimizar el cambio:** hacer solo la fase 1 (tokens + dark mode) y
quedarse en styled-components. Es una posición estable y el 90% del valor del rediseño. Pero
deja la deuda del motor abierta y creciendo.

---

## Fuentes

- [Library entering maintenance mode · styled-components · Discussion #5568](https://github.com/orgs/styled-components/discussions/5568)
- [Make it clear that the project is in "maintenance mode" · Issue #5573](https://github.com/styled-components/styled-components/issues/5573)
- [styled-components maintenance mode: A 40% faster fork | Sanity](https://www.sanity.io/blog/cut-styled-components-into-pieces-this-is-our-last-resort)
- [Vanilla-extract — Zero-Runtime CSS-in-TS](https://awesome-react.dev/library/vanilla-extract)
- [The State of CSS-in-JS in 2026: Is It Dead? — PkgPulse](https://www.pkgpulse.com/guides/state-of-css-in-js-2026)

---

## 8. Decisión final: Tailwind v4

El dueño de la librería eligió **Tailwind v4** en lugar de vanilla-extract. Queda registrado el
razonamiento de §3–§4 como contexto, pero la implementación sigue este apartado.

### 8.1 Lo que NO cambia respecto de la recomendación

Lo importante se mantiene intacto, porque el sustrato es el mismo:

- **Salir de styled-components** (mantenimiento desde marzo 2025, incompatible con RSC).
- **CSS custom properties como única fuente de verdad** en runtime.
- **La arquitectura de tokens de `01-tokens.md`** completa: 3 capas, rampas 50–950, reglas de
  inversión light/dark, nomenclatura `--consus-*`.
- **Cero runtime de estilos** y **compatibilidad con RSC**: Tailwind también compila a CSS estático.
- **Los 4 niveles de customización** de `03-theming-consumers.md`.

Tailwind v4 es CSS-first: su `@theme` genera custom properties, así que encaja con la capa de
tokens sin fricción.

### 8.2 Modelo de distribución: CSS precompilado

Se verificó que **8 proyectos consumen `@consus/react-ui`** (`stockear-next`, `summa-front`,
`consus-forms`, `consus-react-forms`, `consus-react-modules`, `miscellaneous` y otros) y que
**ninguno usa Tailwind**.

Eso descarta el modelo "source + preset": obligaría a los 8 a instalar y configurar Tailwind.

**Tailwind se usa como herramienta de autoría interna y se shippea CSS ya compilado.** El plugin
`@tailwindcss/vite` corre dentro de este build y el resultado entra en `dist/consus-ui.css`. El
contrato de instalación del consumidor no cambia: importa el componente y `styles.css`.

### 8.3 La restricción que impone Tailwind

El scanner lee los archivos como **texto plano**: `bg-${intent}-solid` no produce ninguna clase.
Toda matriz de variantes se escribe con **literales completos** (ver `Button.tsx`, `Badge.tsx`,
`Tag.tsx`). Es más verboso que un `recipe()` de vanilla-extract, pero a cambio lo que no se usa
no se emite.

Corolario práctico: los `Record<Intent, string>` de cada componente son la única forma válida de
expresar la matriz. Un helper que arme el nombre de clase en runtime rompe el build en silencio.

### 8.4 Costo que sí se paga respecto de vanilla-extract

- **Sin type-check de tokens.** `className="bg-brnad-solid"` compila y no pinta nada. Se mitiga
  con el plugin de Tailwind para el editor y con tests que asertan clases (ver `Button.test.tsx`).
- **Orden de cascada entre variantes.** Apilar `peer-checked:peer-enabled:` genera dos selectores
  de hermano encadenados, no uno con ambas pseudoclases. Se resuelve con variantes arbitrarias
  explícitas (`peer-[:checked:enabled]:`) — usado en `Checkbox`, `Radio` y `Switch`.
- **Estados deshabilitados.** Confiar en que `disabled:` gane sobre `hover:` es frágil; se usa
  `enabled:hover:` en los hover y, en `Button`, el swap de clases se decide en JS.
