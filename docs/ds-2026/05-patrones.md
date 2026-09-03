# Consus DS 2026 — Patrones de página

> Componentes de `@consus/react-ui` v5. Namespace de Storybook: **Patrones/**.

Los atómicos (`Button`, `Input`, `Text`, `Card`) no toman decisiones de layout: se
combinan de infinitas formas y cada pantalla resuelve la suya. Eso es exactamente
lo que producía el problema que estos patrones vienen a cerrar: **el mismo
encabezado escrito cinco veces, con cinco valores distintos de padding**.

Un patrón sí toma decisiones. Cada uno de los que siguen tiene una razón escrita
en su JSDoc, y esa razón es la parte importante: si en otro proyecto la razón no
aplica, el patrón tampoco.

---

## 1. El contrato del gutter

Es la pieza que hace que el resto encaje, y la única convención que hay que
entender antes de usar nada.

```
PageContainer                       publica  --consus-page-gutter
 ├── PageHeaderBar                  consume  (margen negativo + padding)
 ├── ...contenido...                         (padding heredado del container)
 └── StickyActionBar                consume  (margen negativo + padding)
```

`PageContainer` aplica el gutter como padding **y lo publica como custom
property**. Las barras que tienen que llegar a los bordes del área de contenido
lo cancelan con un margen negativo y lo reponen adentro como padding propio.

El resultado: la franja de fondo llega a los dos bordes, y su texto sigue
alineado con el del contenido que scrollea por debajo.

**Antes** ese número se repetía a mano en cada barra:

```tsx
// Cinco archivos con esta misma línea. Cambiar el gutter de la página
// dejaba las cinco barras corridas.
className="border-b border-line-muted bg-surface shadow-1 max-sm:-mx-4 sm:-mx-8"
```

**Ahora**:

```tsx
<PageContainer rhythm="none">
  <PageHeaderBar>…</PageHeaderBar>
  <div className="pt-lg">…</div>
  <StickyActionBar>…</StickyActionBar>
</PageContainer>
```

Sin un `PageContainer` arriba, el fallback `0px` deja las barras alineadas con su
contenedor en vez de romper el layout.

| Gutter | Valor | Cuándo |
| --- | --- | --- |
| `none` | `0px` | La barra ya está dentro de algo con padding |
| `sm` | `clamp(12px, 2vw, 16px)` | Paneles, modales, contenido embebido |
| `md` *(default)* | `clamp(16px, 4vw, 32px)` | Páginas de app |
| `lg` | `clamp(24px, 6vw, 64px)` | Landings, contenido de lectura |

Son `clamp()` y no breakpoints a propósito: el gutter crece de forma continua, así
que no hay un ancho intermedio en el que el contenido quede pegado al borde
esperando el siguiente salto.

---

## 2. Anatomía de una página

```
PageContainer  rhythm="none"
  PageHeaderBar
    PageHeaderRow  align="end"        ← qué es esta pantalla + qué buscar
      PageHeaderTitle  eyebrow title subtitle
      SearchField
    PageHeaderRow                     ← con qué filtrarla + cómo verla
      LabeledControl  label="Comparar"   → ChipGroup > ToggleChip
      LabeledControl  label="Vista"      → SegmentedControl
  AutoGrid                            ← el contenido
    Card / ComparisonCard
  StickyActionBar                     ← qué me llevo y qué hago con eso
    Stat + Button
```

Storybook: **Patrones/PageHeaderBar → Pantalla completa (comparador)** renderiza
exactamente este árbol, funcionando.

---

## 3. Catálogo

### Layout

#### `PageContainer`
El contenedor de una página. Aplica y publica el gutter.

| Prop | Tipo | Default | |
| --- | --- | --- | --- |
| `gutter` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | ver tabla arriba |
| `rhythm` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | aire vertical. `none` si la página arranca con un `PageHeaderBar`, que trae el suyo |
| `maxWidth` | `number \| string` | — | sin esto ocupa todo lo disponible, que es lo correcto dentro de un layout con sidebar |
| `as` | `ElementType` | `'div'` | |

#### `PageHeaderBar` · `PageHeaderRow` · `PageHeaderTitle`
La barra de encabezado.

| Prop | Tipo | Default | |
| --- | --- | --- | --- |
| `sticky` | `'desktop' \| 'always' \| 'never'` | `'desktop'` | |
| `bleed` | `boolean` | `false` | contenido a sangre, sin padding interno |

`desktop` y no `always`: fija en un teléfono, una barra con título, búsqueda,
filtros y controles de vista se lleva un tercio de la pantalla, y lo que queda
para el contenido es una rendija.

Se resuelve **en CSS** (`md:sticky`, corte en 768px = el mismo de `useIsMobile`) y
no en JS: resuelto en JS, el primer render del servidor siempre dice "desktop" y
la barra salta de posición al hidratar.

`PageHeaderRow` — `align`: `'end'` para la fila del título (la búsqueda queda
apoyada sobre la misma línea de base aunque el bloque de título sea más alto por
llevar subtítulo), `'center'` para la de controles.

`PageHeaderTitle` — `title`, `subtitle`, `eyebrow`, `headingLevel` (`1` por
defecto). Se monta sobre `Heading`, que separa el nivel del tamaño: el tamaño es
decisión visual, el nivel es estructura y lo usan el lector de pantalla y el
buscador.

#### `AutoGrid`
Grilla responsive sin un solo breakpoint. La cantidad de columnas la decide el
**ancho disponible**, no el del viewport: la misma grilla dentro de un panel
angosto en un monitor grande baja a una columna.

| Prop | Tipo | Default |
| --- | --- | --- |
| `minItemWidth` | `number \| string` | `280` |
| `gap` | `Spacing` | `'md'` |
| `mode` | `'fill' \| 'fit'` | `'fill'` |

> **El `min()` no es opcional.** `minmax(min(340px, 100%), 1fr)` y no
> `minmax(340px, 1fr)`: en un contenedor más angosto que el mínimo, la segunda
> forma no achica la columna y la grilla desborda horizontalmente.

`fill` mantiene las columnas del ancho mínimo y deja el sobrante vacío; `fit`
reparte el sobrante entre las que hay. Con pocos items, `fit` los estira a lo
ancho de la pantalla — casi nunca es lo que se quiere en un listado de tarjetas.

#### `StickyActionBar`
La barra de acciones al pie: el resumen a la izquierda, las acciones a la derecha.

`position`: `'sticky'` (default) vive en el flujo de la página; `'fixed'` se
despega del viewport.

> **Por qué `sticky` por defecto.** Un `fixed` no sabe nada del layout: si la app
> tiene un sidebar, la barra le pasa por encima y hay que corregirla con un `left`
> que replique el ancho del sidebar en cada estado. Encima tapa el final del
> contenido, así que la página tiene que agregarse un padding inferior que
> coincida con el alto de la barra — dos valores acoplados a mano que se
> desincronizan en cuanto la barra cambia de alto. Un `sticky bottom-0` no tiene
> ninguno de los dos problemas.

---

### Tipografía y datos

#### `Overline`
El rótulo chico que nombra al control o al dato que tiene al lado. "VISTA",
"ORDEN", "ÚLTIMA VEZ". No es contenido: es la etiqueta de otra cosa, y por eso
está en el tamaño más chico, en versalitas y apagado.

Es un `Text` con el rol fijado, así que acepta todas sus props (`tag`, `intent`,
`truncate`). `uppercase` va en el CSS y no en el texto fuente, así el lector
anuncia "vista" y no "V-I-S-T-A".

#### `LabeledControl`
El par rótulo + control que se repite en cada encabezado.

> **No es un `<label>`.** Lo que rotula casi nunca es un control único con su
> propio `id` — es un grupo (`role="group"`) o una fila de botones, y un
> `<label for>` apuntando a un grupo no lo nombra. Este componente aporta el
> rótulo **visual**; el accesible lo da el `label` obligatorio del control.

#### `Stat`
Un número con su rótulo. El rótulo va **arriba**, al revés de como se escribe una
oración: el número es lo que se busca al mirar, y ponerlo segundo obliga a leer el
rótulo para llegar a él.

`label` · `value` · `hint` · `size` (`'sm' | 'lg' | 'xlg'`) · `align` · `intent`.

#### `Meter`
Cuánto hay de lo que debería haber.

> **`role="meter"`, no `progressbar`.** `progressbar` es una tarea avanzando hacia
> su fin y se espera que llegue al 100% sola. Esto es una **medición** dentro de un
> rango conocido: no avanza sola y puede bajar. Para lo primero está `ProgressBar`
> en esta misma librería.

`label` es obligatorio, y el estado que representa el color tiene que estar
**también en texto** al lado: una barra roja y una amarilla son la misma barra
para quien no distingue esos colores (WCAG 1.4.1).

---

### Controles

#### `SegmentedControl`
Selector único entre pocas opciones excluyentes, todas a la vista.

| Prop | Tipo | Default |
| --- | --- | --- |
| `options` | `SegmentedOption<T>[]` | — |
| `value` / `onChange` | `T` / `(v: T) => void` | — |
| `label` | `string` | **obligatorio** |
| `variant` | `'outline' \| 'pill'` | `'outline'` |
| `size` | `'sm' \| 'md'` | `'md'` |
| `fullWidth` | `boolean` | `false` |

`outline` son botones sueltos, para un ajuste al margen de un encabezado. `pill`
es una pista con el seleccionado resaltado adentro, para una elección que cambia
lo que se está mirando y merece más peso.

> **Son `<button aria-pressed>` y no radios.** Un grupo de radios es una respuesta
> que se confirma más tarde dentro de un formulario; esto aplica el cambio en el
> momento del click, que es lo que un botón de estado comunica.

Con más de cuatro opciones, o etiquetas largas, corresponde un `Select`: acá todas
compiten por el mismo renglón.

#### `ToggleChip` · `ChipGroup`
Un filtro que se prende y se apaga, y la fila que los contiene.

| Prop | Tipo | |
| --- | --- | --- |
| `label` | `ReactNode` | |
| `selected` | `boolean` | |
| `leading` | `ReactNode` | logo, punto de color |
| `trailing` | `ReactNode` | tilde, cruz |
| `count` | `number` | va **dentro** del chip: suele ser la pregunta con la que se entra a la pantalla |
| `emphasis` | `'inverse' \| 'brand'` | |
| `dimWhenUnselected` | `boolean` | para cuando el `leading` es una imagen a color |

`ChipGroup` — `label` obligatorio, `scrollOnMobile` convierte la fila en carrusel
debajo de 768px: media docena de chips apilados en tres renglones empujan el
contenido fuera de la pantalla, que es justo lo que se venía a filtrar.

> **`aria-pressed`, no `aria-selected`.** `aria-selected` pertenece a un
> `listbox`/`tab`, donde el contenedor maneja el foco con las flechas. Una fila de
> chips que se prenden de a varios, cada uno tabulable, es un conjunto de botones
> de estado.

#### `SearchField`
El campo de búsqueda de una pantalla.

**La presencia de `onSubmit` decide la forma del componente.** Con `onSubmit`, el
campo se envuelve en un `<form>` y aparece el botón: es la señal de que hay algo
que enviar, y Enter hace lo mismo. Sin él, el filtro es en vivo sobre lo que ya
está cargado.

La diferencia importa: una búsqueda que viaja al servidor en cada tecla dispara un
pedido por letra, y los resultados vuelven desordenados.

La lupa por defecto es un SVG inline, no un icono de librería: el componente no
arrastra dependencias. `icon` la reemplaza por la del sistema de iconos de cada
app.

#### `QuantityStepper`
El contador de unidades de un item.

> **Los botones NO se deshabilitan mientras se guarda.** El guardado va con
> debounce justamente para poder tocar varias veces seguidas; bloquearlos a mitad
> de camino se comería los clicks del medio. El número es estado local, así que
> responde al toque aunque el pedido siga viajando, y `aria-busy` informa que
> todavía no está confirmado.

`aria-live="polite"` en el número: al tocar un botón el foco se queda en el botón,
así que sin la región viva el lector no anunciaría el valor nuevo.

---

### Superficies

#### `Card` · `CardSection`
La tarjeta del sistema es el átomo `Card`. Ver [06-atomos.md](./06-atomos.md).

Para una tarjeta armada por secciones —franja de imagen arriba, pie con otro
fondo abajo— el armado es:

```tsx
<Card as="article" padding="none" clip radius="xl" interactive>
  <CardSection>…</CardSection>
  <CardSection tone="sunken" divider="top" pushToEnd spread>…</CardSection>
</Card>
```

> **Nota histórica.** Hasta v5.0 existía un `SurfaceCard` aparte, porque `Card`
> era `display: inline-block` con padding propio y no servía para esto. En v5.1
> `Card` pasó a ser `flex` en columna con `padding` configurable, así que las dos
> se unificaron: `SurfaceCard` = `Card padding="none" clip`.

#### `NewEntityCard`
El atajo para crear algo, con la forma de un lugar más de la grilla.

| Prop | | |
| --- | --- | --- |
| `title` | `string` | qué se crea, en imperativo: "Crear lista de productos" |
| `description` | `string` | qué se gana creándolo. Con un título claro, sobra |
| `to` / `onClick` | | con `to` es un `<Link>`; con `onClick`, un `<button>` |
| `icon` | `ReactNode` | por defecto un `+` |
| `layout` | `'grid' \| 'row'` | baldosa de grilla, o fila al final de una lista |
| `minHeight` | `number \| string` | `200` — iguala la baldosa a las tarjetas vecinas |

Va **al final** del listado y no en una barra aparte: el momento en que alguien
quiere crear otra es justo después de mirar las que ya tiene, y ahí es donde está
el ojo. Un botón "Nuevo" en el encabezado obliga a volver arriba.

> **Por qué el borde punteado, y por qué no es una `Card`.** Es un HUECO, no
> contenido: dice "acá podría haber una más" sin competir por atención con las que
> ya existen. Con el borde sólido de una tarjeta real, a la vista es una tarjeta
> más y hay que leerla para descubrir que no lo es. Una `Card` es una superficie
> con contenido; esto es su ausencia.

> **El elemento entero es el control.** Hasta v5.0 el único punto accionable era
> un `PlusButton` adentro: clickear la tarjeta no hacía nada, y en una grilla de
> tarjetas que sí son clickeables eso se aprende a los tropezones.

Con descripción, el nombre accesible se declara entero y con separador
(`"Crear lista. Elegí productos…"`): dejarlo salir de la concatenación de los dos
textos depende de si el motor inserta un espacio entre nodos inline — Chrome sí,
jsdom no.

#### `EmptyState`
El vacío de una grilla entera.

| Prop | | |
| --- | --- | --- |
| `title` · `description` · `icon` · `action` · `footer` | | |
| `variant` | `'dashed' \| 'plain'` | `dashed` es un hueco a llenar; `plain` es un resultado legítimo que dio vacío |
| `minHeight` | `number \| string` | `280` |

Lleva `role="status"`: un estado vacío casi siempre aparece **después** de una
acción — filtrar, buscar, borrar el último item. Sin región viva el lector no
anuncia nada y la persona se queda esperando resultados que no van a llegar.

> **Cuál de los dos.** `EmptyMessageCard` es una `Card`: una superficie con el
> mismo peso visual que el contenido real, y sirve cuando el vacío ocupa el lugar
> de **una** tarjeta. `EmptyState` ocupa el lugar de la **grilla entera**, y ahí
> una superficie sólida del tamaño de la pantalla pesa más que lo que está
> reemplazando.

---

### Comparación

#### `ComparisonCard` · `ComparisonOptionRow` · `ComparisonCardSkeleton`

Un item y lo que cada opción cobra por él. **Una tarjeta por item, una fila por
opción.**

> **Por qué las opciones son filas y no columnas.** Con las opciones en columnas,
> cada opción que se agrega hace la tarjeta más ancha, y a partir de tres o cuatro
> la grilla deja de entrar en una pantalla. Como filas, una opción más la hace más
> **alta**: el ancho de la tarjeta no depende de cuántas cosas se comparen, así que
> la grilla sigue siendo la misma.

**Los tres altos reservados.** Son la razón por la que la comparación se lee en
horizontal — mirando el tope de una tarjeta y el de la de al lado:

1. **El título**, `titleLines` renglones aunque entre en menos. Sin la reserva, un
   nombre de una línea sube su bloque de precios y las tarjetas dejan de alinearse.
   El alto va en el contenedor y no en el título: `line-clamp` vuelve al elemento
   un `-webkit-box`, que no centra su propio contenido. Se mide en `lh` porque la
   tipografía es fluida y no tiene un alto fijo en px.
2. **La línea de subtítulo/badge**, `min-h-[22px]`: la pastilla es más alta que el
   texto suelto y no la tienen todos los items.
3. **Cada fila de opción**, vía `rowMinHeight`. Se publica como custom property
   para **todas** las filas de la tarjeta a la vez: el invariante es que midan lo
   mismo entre sí, y una prop por fila permitiría romperlo sin querer.

```tsx
COMPARISON_ROW_MIN_HEIGHT.compact      //  64 — valor + referencia
COMPARISON_ROW_MIN_HEIGHT.comfortable  //  84 — + la línea de etiquetas
```

**`ComparisonOptionRow`**

| Prop | | |
| --- | --- | --- |
| `leading` | `ReactNode` | quién ofrece: logo, nombre del plan |
| `value` / `compareAtValue` | `ReactNode` | el valor, y el valor sin descuento tachado |
| `caption` | `ReactNode` | el valor llevado a su unidad de referencia |
| `tags` | `string[]` | condiciones. Se muestra `maxVisibleTags` (1) y el resto se cuenta en una pastilla |
| `state` | `'best' \| 'default' \| 'unavailable'` | |
| `bestLabel` | `string` | la marca del ganador, **en texto** además del color |
| `href` / `onClick` | | la fila **entera** es el destino |

> **`best` solo cuando hay algo que ganar.** Con una sola opción disponible, o con
> todas empatadas, marcar una es inventar una diferencia que no existe — y
> contradice el "mismo precio en los N" que dice el pie. Esa decisión es de quien
> arma los datos; la fila solo la pinta.

> **El borde del ganador no se pisa en hover.** Es lo único que lo distingue:
> cambiarlo al pasar el mouse sería sacarle la marca justo cuando lo están por
> clickear.

Las etiquetas no envuelven: los nombres de promoción son largos y variables, y
dejarlas envolver hacía que cada fila midiera distinto y la tarjeta se estirara
sin control — que es exactamente lo que rompe la comparación.

**El esqueleto recibe las mismas medidas** (`optionsCount`, `rowMinHeight`,
`mediaSize`, `withFooter`). Si midiera otra cosa que la tarjeta que reemplaza, la
grilla saltaría al terminar la carga, y eso es peor que no mostrar nada: el ojo ya
había fijado dónde iba a leer.

---

## 4. Reglas de autoría

Valen para cualquier patrón nuevo que se agregue acá.

1. **Tokens semánticos, nunca primitivas.** `bg-surface`, `border-line-muted`,
   `text-fg-subtle`, `bg-success-soft`. Nunca un hex, nunca `bg-neutral-100`.
   Ver [01-tokens.md](./01-tokens.md).
2. **Clases escritas completas.** El scanner de Tailwind lee texto plano:
   `` `bg-${intent}-soft` `` no produce ninguna clase en el CSS final. Para variar
   por intent están los mapas de [`styles/intent.ts`](../../src/styles/intent.ts).
3. **Lo que varía en runtime va por custom property**, no por clase interpolada:
   `--consus-auto-grid-min`, `--consus-comparison-row-min-h`,
   `--consus-page-gutter`.
4. **Un `label` accesible obligatorio** en todo lo que sea un grupo de controles.
5. **Container queries antes que media queries.** Un componente dentro de un panel
   angosto en un monitor grande necesita adaptarse a *su* contenedor. Cuando la
   media query es inevitable, el corte es 768px (`md:` / `max-md:`), el mismo de
   `useIsMobile`.
6. **El color nunca comunica solo.** Todo estado que se marca con color lleva
   también texto o forma.
7. **El porqué se escribe.** Cada decisión no obvia va comentada en el componente,
   en presente y explicando qué pasaba sin ella. Ese comentario es lo que hace que
   el patrón se pueda mover a otro proyecto sin repetir el error que lo originó.
