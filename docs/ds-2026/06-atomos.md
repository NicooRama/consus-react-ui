# Consus DS 2026 — La capa atómica

> Estado de `@consus/react-ui` v5.1. Complementa a [05-patrones.md](./05-patrones.md),
> que documenta la capa de composición.
>
> `02-atoms.md` es el documento de **planificación** de la migración (escrito
> cuando el motor todavía era styled-components). Este describe lo que hay.

---

## 1. Qué cambió en v5.1

Los patrones de la fase anterior dejaron a la vista tres problemas de la capa de
abajo. Los tres eran del mismo tipo: **un default que peleaba contra todos sus
usos**, y que cada consumidor deshacía a mano.

| Átomo | El default equivocado | La prueba |
| --- | --- | --- |
| `Text` | resolvía todo a `style` inline | `className` no podía pisar tamaño ni color; había `!important` en los consumidores |
| `Card` | `display: inline-block` + `height: fit-content` | prácticamente todos los call-sites arrancaban con `flex`, `grid h-auto` o `h-full w-full` |
| `Badge` | `size="xs"` era un alias de `sm` | la pastilla minúscula estaba escrita a mano en 4 lugares |

Y faltaban tres átomos que los patrones estaban improvisando: `Heading`, `Dot` y
`VisuallyHidden`.

---

## 2. `Text` — de estilos inline a clases

### El problema

Hasta v5.0, `Text` resolvía `size`, `weight`, `color`, `textAlign`, `uppercase` y
`underline` a un objeto `style`. Un estilo inline le gana en especificidad a
cualquier clase, así que estas tres cosas —todas razonables— no funcionaban:

```tsx
<Text className="text-fg-muted">…</Text>        // el color no cambiaba
<Text className="text-lg">…</Text>              // el tamaño no cambiaba
<Card className="[&_p]:text-center">…</Card>    // la alineación no bajaba
```

El propio código de la librería lo esquivaba pasando todo como prop, y los
consumidores terminaban escribiendo `!important`.

### La regla

La misma que ya usaban los contenedores en `box.classes.ts`:

> **Token conocido → clase. Valor arbitrario → estilo inline.**

`size="lg"` sale por clase (`text-lg`) y el consumidor la puede pisar.
`size={13}` sigue siendo inline, porque no hay clase posible: el CSS de la
librería ya está compilado cuando ese valor aparece en la app del consumidor.

La traducción vive en [`styles/css/text.classes.ts`](../../src/styles/css/text.classes.ts),
gemelo de `box.classes.ts`.

### Props nuevas

| Prop | | |
| --- | --- | --- |
| `align` | `'left' \| 'center' \| 'right' \| 'justify'` | tipada. `textAlign` sigue andando, deprecada |
| `leading` | `'none' \| 'tight' \| 'snug' \| 'normal' \| 'relaxed'` | |
| `lines` | `1…6` | recorte a N renglones |
| `truncate` | `boolean` | recorte a uno |
| `pretty` | `boolean` | `text-wrap: pretty` — no deja una palabra sola en el último renglón |
| `prose` | `boolean` | ancho máximo cómodo de lectura |
| `nowrap` | `boolean` | |
| `color` | + `'muted' \| 'subtle' \| 'inverse' \| 'on-solid' \| 'disabled'` | los nombres de los tokens, además de `solid`/`fade` de v4 |

> **`lines` reemplaza al `className="line-clamp-2"` escrito a mano.** No es solo
> comodidad: `line-clamp` convierte al elemento en un `-webkit-box`, que deja de
> centrar su propio contenido. Ese es el bug clásico del título de tarjeta, y por
> eso el alto reservado va en el contenedor y no en el `Text`.

> **Sin `color` ni `intent` no se emite color y el texto HEREDA.** Emitir
> `fg-default` por defecto rompe cualquier bloque con fondo propio: en claro
> dejaba texto gris oscuro sobre el azul del sidebar.

---

## 3. `Card` — la superficie de contenido

### Qué cambió

`.consus-card` pasó de `display: inline-block; height: fit-content` a
`display: flex; flex-direction: column`.

Las dos propiedades viejas peleaban contra todos sus usos:

- Un `inline-block` no llena la celda de grilla que le toca.
- `height: fit-content` anula el `align-items: stretch` que hace que las tarjetas
  de una fila midan lo mismo. Sin eso, un pie con `margin-top: auto` no tiene
  contra qué empujar y los pies quedan a distinta altura entre vecinas.

Quien quiera el alto al contenido lo pide explícito con `h-fit`, que como utility
le gana a la capa `components`.

### Props

| Prop | Tipo | Default | |
| --- | --- | --- | --- |
| `padding` | `Spacing \| 'none'` | — | sin especificar usa `--consus-card-padding` |
| `direction` | `'column' \| 'row'` | `'column'` | `row` es la vista de lista |
| `clip` | `boolean` | `false` | recorta al radio |
| `interactive` | `boolean` | `false` | tiñe el borde en hover |
| `radius` | `'md' \| 'lg' \| 'xl'` | — | sin especificar usa `--consus-card-radius` |
| `elevation` | `0…3` | `1` | |
| `container` | `boolean` | `false` | habilita `@container/card` |
| `as` | `ElementType` | `'div'` | `article` cuando la tarjeta es contenido real |

> **Por qué la base sigue en `@layer components`.** Entre dos utilities de la
> misma propiedad gana la que Tailwind emite más abajo, no la última del string
> de clases. Con la base en la capa `components`, cualquier `className` del
> consumidor le gana siempre. Por eso `padding` solo emite una clase cuando se lo
> pide explícitamente: si emitiera `p-md` siempre, un `className="p-0"` del
> consumidor entraría en un empate que decide Tailwind y no él.

> **`interactive` no agrega `onClick` ni `cursor-pointer`.** Si la tarjeta navega,
> adentro tiene que haber un `<a>` de verdad. Una tarjeta con `onClick` en un
> `<div>` no se puede abrir en otra pestaña, no la ve el buscador y no la alcanza
> el teclado.

### `CardSection`

Una banda dentro de una `Card padding="none"`: cabecera, cuerpo o pie.

| Prop | | |
| --- | --- | --- |
| `tone` | `'plain' \| 'sunken'` | `sunken` para la conclusión de la tarjeta (un veredicto, un total) |
| `divider` | `'none' \| 'top' \| 'bottom'` | |
| `padding` | `Spacing \| 'none'` | default `md` |
| `pushToEnd` | `boolean` | `margin-top: auto` — alinea los pies entre tarjetas |
| `spread` | `boolean` | reparte el contenido a los extremos |

Absorbe al `SurfaceCard` / `SurfaceCardFooter` que existió brevemente en v5.0.

---

## 4. `Badge` — la pastilla de estado

`intent` (qué comunica) × `variant` (cuánto énfasis) × `size` × `shape`.

| Prop | Valores | |
| --- | --- | --- |
| `intent` | `neutral \| brand \| success \| warning \| danger \| info` | |
| `variant` | `soft` (default) `\| solid \| outline` | los nombres de v4 se siguen aceptando y se mapean solos |
| `size` | `xs \| sm \| md` | **`xs` es un tamaño real desde v5.1**, ya no un alias de `sm` |
| `shape` | `pill` (default) `\| rounded` | |
| `bordered` | `boolean` | agrega el borde del intent al énfasis `soft` |
| `dot` | `boolean` | punto de color a la izquierda |
| `uppercase` | `boolean` | |

### La pastilla embebida

```tsx
<Badge intent="success" size="xs" shape="rounded" bordered>−18%</Badge>
```

Es la que va **dentro** de otro componente: el ahorro en el encabezado de una
tarjeta, una promo al pie de una fila de precio, el estado sobre la foto de un
producto. Estaba escrita a mano en cuatro lugares distintos.

- `xs` no lleva padding vertical: el alto lo da el interlineado del texto. Con
  padding arriba y abajo desalinea el renglón donde vive.
- `rounded` en vez de `pill` porque una cápsula embebida en una línea de texto se
  lee como un botón.
- `bordered` le devuelve el contorno cuando el fondo de abajo ya está teñido —
  la pastilla de ahorro dentro de una fila destacada, si no, se funde con ella.

> **`Badge` vs `Tag`.** `Badge` es estado y no es interactivo. Si necesita click
> o quitarse, es un `Tag`.

---

## 5. Átomos nuevos

### `Heading`

El **nivel** es estructura y el **tamaño** es una decisión visual. Separarlos es
todo el punto:

```tsx
<Heading level={1} size="lg">Comparador de precios</Heading>
<Heading level={3} size="sm" lines={2}>{product.name}</Heading>
```

Sin esa separación, quien diseña elige el `<h*>` por su tamaño y la página termina
con un índice que salta de h1 a h4, o con tres h1. Los defaults por nivel
(`1: xlg … 6: xs`) son solo eso: defaults.

Se monta sobre `Text`, así que acepta `lines`, `pretty`, `leading`, `intent`.

### `Dot`

El punto de color que marca un estado, al principio de un chip de filtro o en una
leyenda. Estaba escrito a mano —`<span className="h-[8px] w-[8px] rounded-full …" />`—
en cada uno de esos lugares, cada vez con un tamaño distinto.

Sin `label` es decorativo y se marca `aria-hidden`, que es lo correcto cuando al
lado hay texto que ya dice el estado. Con `label` es legible para el lector — y
ahí conviene revisar si no correspondía texto visible: un color solo no comunica
(WCAG 1.4.1).

### `VisuallyHidden`

Texto que solo existe para el lector de pantalla.

```tsx
<Badge intent="danger">Vencido<VisuallyHidden> — estado de la factura</VisuallyHidden></Badge>
```

`display: none` y `visibility: hidden` sacan el elemento del árbol de
accesibilidad: el lector tampoco lo ve. El truco correcto es recortarlo a un píxel
dejándolo en el flujo (`sr-only`).

Preferir `aria-label` cuando el elemento **no tiene texto propio**. Esto es para
AGREGAR contexto a un texto que sí existe: un `aria-label` en ese caso lo
reemplaza y se pierde lo que ya decía.

---

## 6. Un intent, no tres cadenas de clases

El patrón que aparece en cualquier app con estados es este:

```ts
// ANTES — el mismo color escrito tres veces, y nada verificaba que coincidieran
{ key: 'none', description: 'Sin stock',
  chipClass: 'border-danger-line bg-danger-soft text-danger-fg',
  dotClass: 'bg-danger',
  barClass: 'bg-danger' }

// AHORA
{ key: 'none', description: 'Sin stock', intent: 'danger' }
```

El dato del dominio guarda **la intención**, y los átomos la pintan:

```tsx
<Badge intent={option.intent} size="xs" shape="rounded" bordered uppercase>…</Badge>
<Dot intent={option.intent} />
<Meter intent={option.intent} value={progress} label={…} />
```

Agregar un estado pasa a ser una línea en vez de tres cadenas de clases que hay
que mantener coherentes a mano.

---

## 7. Migración desde v5.0

Ninguna de estas es una API rota; todas son cambios de comportamiento visual.

| Qué | Antes | Ahora |
| --- | --- | --- |
| `Card` | `inline-block`, alto al contenido | `flex` en columna, estira en grilla. Para el comportamiento viejo: `className="inline-block h-fit"` |
| `Text` | props ganaban sobre `className` | `className` gana. Si algo dependía de lo contrario, sacar el `!important` |
| `Badge size="xs"` | igual que `sm` | más chico de verdad |
| `SurfaceCard` | componente propio | `Card padding="none" clip` |
| `ComparisonBadge` | componente propio | `Badge intent="success" size="xs" shape="rounded" bordered` |
| `NewEntityCard` | `Card` sólida + `PlusButton` adentro | hueco punteado, y el elemento entero es el control. `description` + `onClick` siguen compilando: sin `title`, la descripción pasa a ser el título |
