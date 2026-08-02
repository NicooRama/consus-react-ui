/**
 * Intención semántica de un componente.
 *
 * Reemplaza al viejo `ThemeColorIndex` (`"primary.normal"`, `"gray.darken"`…).
 * Aquel tipo dejaba pasar cualquier color a cualquier prop: `color="gray.lightest"`
 * compilaba y producía blanco sobre blanco. Un intent no admite estados
 * imposibles, y cada uno tiene sus pares de contraste validados en ambos modos.
 *
 * Cada intent expone las mismas claves (`bg-{i}-solid`, `bg-{i}-soft`, `fg-{i}`,
 * `border-{i}`…), así que agregar uno nuevo no obliga a tocar los componentes.
 */
export type ConsusIntent = 'brand' | 'neutral' | 'danger' | 'success' | 'warning' | 'info'

/** Claves de la escala de espaciado — mapean a `--consus-space-*`. */
export type Spacing = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xlg' | 'x1' | 'x2' | 'x3' | 'x4'

/** Claves de la escala tipográfica — mapean a `--consus-text-*`. */
export type Size = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xlg' | 'xxlg' | 'xxxlg'

/** Claves de peso tipográfico. */
export type Weight = 'bold' | 'semiBold' | 'regular' | 'light'

/**
 * Cómo renderizar un item: una clave a leer del objeto, o una función de render.
 */
export type ConsusRender<T = unknown> = string | ((item: T) => React.ReactNode)

export type ComparatorFn<T> = (option: T) => (selected: T) => boolean
