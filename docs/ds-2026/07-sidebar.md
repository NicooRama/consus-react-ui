# Consus DS 2026 — AppSidebar

> `@consus/react-ui` v5.1. Storybook: **Patrones/AppSidebar**.
> Reemplaza a `Sidebar`, `LeftSidebar` y `TopSidebar`, que quedan funcionando
> pero deprecados.

`AppSidebar` es el **shell** de la app: la navegación lateral, la barra superior
de mobile y el contenido, en un solo componente. Salió de la app de stockear, que
lo había reconstruido entero por fuera de la librería — que es la señal de que al
de la librería le faltaban cosas.

---

## 1. Qué tiene que el anterior no tenía

| | `LeftSidebar` (v5.0) | `AppSidebar` (v5.1) |
| --- | --- | --- |
| Alcance | solo el `<nav>` + overlay; el shell lo armaba la app | nav + overlay + columna de contenido + barra superior de mobile |
| Buscador del menú | — | ✓, insensible a acentos |
| Secciones plegables | — | ✓, con contador y chevron |
| Contador por item | — | ✓, y en riel se reduce a un punto |
| Marca del activo | estilos del link | fondo teñido **+ barra en el borde** |
| Riel | ✓ | ✓, con `title` en cada item |
| Pie de cuenta | slot `footer` genérico | panel con avatar, iniciales, esqueleto, entrar y salir |
| Dónde estoy, en mobile | — | la barra superior dice sección + pantalla |
| Textos | fijos en español | `labels`, traducibles |

---

## 2. Anatomía

```
AppSidebar
  nav                         ← 248px, o 68px en riel
    marca + hamburguesa (solo mobile)
    botón de colapsar         ← flotando SOBRE el borde
    SearchField del menú
    secciones
      SidebarNavLink × N
    SidebarAccountPanel
  overlay                     ← solo mobile
  columna de contenido
    header de mobile          ← hamburguesa + "dónde estoy"
    children
```

---

## 3. Las decisiones

### Dos modos, dos árboles — y por qué no es CSS

La rama la decide `useIsMobile(desktopBreakpoint)` y no una media query, porque el
modo cambia **qué se renderiza** y no solo cómo se ve: el riel no existe en el
drawer, y el drawer no tiene botón de colapsar.

Esconder con CSS lo que no corresponde deja los dos juegos de controles en el
árbol de accesibilidad. En concreto: dos botones "Abrir menú", y el lector no
puede distinguirlos.

Es la excepción a la regla general del sistema (*container queries antes que
media queries*), y vale porque la diferencia es estructural.

### El contenido va adentro

En escritorio el aside es `sticky`: sigue en el flujo y ocupa la línea entera, así
que un hermano **posterior** cae debajo — fuera de la ventana. La fila flex es lo
que lo pone al lado.

Se podría sacar el aside del flujo y compensar con `padding-inline-start` en el
contenido, pero ese offset hay que mantenerlo sincronizado a mano con el ancho y
con el estado de riel, y se rompe apenas alguien toca `--consus-sidebar-w`. Acá el
ancho lo reparte el layout.

### El botón de colapsar vive sobre el borde

En riel no queda ancho para una fila con texto, y mover el control entre modos
haría que cambie de lugar justo cuando se lo está usando. Flotando sobre el borde
está en el mismo punto en los dos estados.

### El nombre del item nunca se quita del DOM

Ni en riel. Es el nombre accesible del enlace, y un `<a>` que solo contiene un
icono decorativo se anuncia como "enlace" a secas. En riel se oculta
**visualmente** (`sr-only`) y el `title` lo repite para quien ve la pantalla.

### El contador va por `aria-label`, no por concatenación

Con la pastilla como texto suelto dentro del enlace, el nombre accesible depende
de si el motor inserta un espacio entre dos nodos inline — Chrome sí, jsdom no — y
sale "Stock5" pegado en la mitad de los casos. Además en riel la pastilla es un
punto sin texto y el dato se perdía entero.

Ahora el enlace declara `aria-label={label}, {badgeLabel ?? badge}`. Cumple WCAG
2.5.3 (*Label in Name*): el nombre accesible contiene al texto visible. `badgeLabel`
está para que el número diga algo — "5" solo no dice nada:

```tsx
{ id: 'stock', label: 'Stock', badge: '5', badgeLabel: '5 productos por reponer' }
```

### La barra del activo

El fondo teñido solo no alcanza: cuando la fila de al lado está en hover, las dos
se ven pintadas y no se distingue "estoy acá" de "esto está resaltado". La barra
de 3px en el borde es lo que lo resuelve.

### El pie no es una entrada del menú

Cuando "Mi cuenta" es un item más de la navegación, cerrar sesión se ve igual que
ir a otra pantalla — misma forma, mismo peso, y una de las dos es irreversible.
Fijo abajo, fuera del scroll, además responde la pregunta que nadie debería tener
que buscar: con qué cuenta estoy entrado.

### Sin `react-tooltip`

El tooltip del riel es el `title` nativo y no el `WithTooltip` de la librería:
aquel arrastra `react-tooltip`, que es un peer **opcional**, y un sidebar es lo
primero que monta cualquier app — no puede convertir una dependencia opcional en
obligatoria.

---

## 4. Props

| Prop | Tipo | Default | |
| --- | --- | --- | --- |
| `sections` | `SidebarNavSection[]` | — | `{ id, title, items, collapsible? }` |
| `brand` | `SidebarBrand` | — | `{ name, logo?, to }` |
| `active` | `string` | — | id del item activo → `aria-current="page"` |
| `searchable` | `boolean` | `true` | con menú corto conviene apagarlo |
| `account` | `SidebarAccount` | — | `{ name, email?, picture? }` |
| `loadingAccount` | `boolean` | `false` | el pie muestra el esqueleto |
| `signInTo` / `signOutTo` | `string` | — | sin ninguno de los dos, no hay pie |
| `footer` | `ReactNode` | — | reemplaza al panel de cuenta |
| `desktopBreakpoint` | `number` | `1024` | debajo es drawer y no hay riel |
| `labels` | `AppSidebarLabels` | español | ver `DEFAULT_SIDEBAR_LABELS` |

`SidebarNavItem.icon` acepta una definición del sistema (`icons.user`,
`fontAwesomeToIcon(faHouse)`) **o cualquier nodo**. Aceptar las dos formas es lo
que hace portable al sidebar: un proyecto con su propio juego de iconos pasa sus
elementos y no convierte nada.

Anchos: `--consus-sidebar-w` (248px) y `--consus-sidebar-rail-w` (68px). Son
tokens, así que se ajustan sin tocar la librería.

---

## 5. Migración desde `Sidebar` / `LeftSidebar`

```tsx
// Antes
<Sidebar sections={[{ title: 'Explorar', buttons: [{ id, to, label, icon }] }]}
         active={active} brand={<Logo/>} footer={<Cuenta/>} topButtons={[]} />

// Ahora
<AppSidebar sections={[{ id: 'explore', title: 'Explorar', items: [{ id, to, label, icon }] }]}
            active={active}
            brand={{ name: 'Consus', logo: <Logo/>, to: '/' }}
            account={account} signInTo="/ingresar" signOutTo="/salir">
  {children}
</AppSidebar>
```

Los cambios de forma:

1. Las secciones llevan `id` y su lista se llama `items` (era `buttons`).
2. `brand` pasa de `ReactNode` a `{ name, logo, to }` — el sidebar necesita el
   nombre para el título de mobile y el destino para el link de la marca.
3. El contenido de la app va **adentro**, como `children`. Ya no hace falta montar
   `TopSidebar` aparte: la barra de mobile viene incluida.
4. `footer` sigue existiendo, pero para una cuenta conviene `account` +
   `signInTo` / `signOutTo`, que traen el panel armado.

`SidebarProvider` no cambia: sigue siendo el que guarda `opened` / `collapsed` y
bloquea el scroll del body con el drawer abierto.

---

## 6. Arreglo de paso: `useActiveSidebarButton`

Ordenaba una copia por longitud de `to` descendente y después buscaba sobre el
array **original**: el desempate nunca sucedía. Con `/stock` y `/stock/editar` en
el mismo menú, cuál quedaba marcado dependía del orden del array.

Ahora busca sobre el ordenado, y el parámetro es estructural (`{ id, to }[]`) para
que sirva igual a los items de `AppSidebar` y a los del sidebar viejo.
