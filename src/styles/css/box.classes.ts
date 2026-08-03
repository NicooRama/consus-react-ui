import type { CSSProperties } from 'react'

import type { Spacing } from '../../utils/types'
import { makeGridLines, parseMeasure } from './style.utils'

/**
 * Layout de los contenedores como CLASES de Tailwind.
 *
 * ─── Por qué no todo puede ser una clase ─────────────────────────────────────
 * Tailwind escanea el código fuente como texto plano y emite el CSS en tiempo
 * de build. Estos contenedores aceptan valores que recién existen cuando la app
 * del consumidor corre (`gap={13}`, `columns="200px 1fr auto"`), y para esos no
 * hay ninguna clase posible: el CSS de `@consus/react-ui` ya está compilado y
 * publicado cuando ese valor aparece.
 *
 * Entonces la regla es: **token conocido → clase; valor arbitrario → estilo
 * inline**. El caso común (`gap="md"`, `padding="lg"`, `columns={3}`) sale por
 * clase y el consumidor lo puede pisar con su propio `className`, que es lo que
 * un estilo inline no le dejaba hacer. El escape inline queda solo para lo que
 * no tiene otra forma de expresarse.
 *
 * ─── Por qué los nombres están escritos enteros ──────────────────────────────
 * `` `p-${token}` `` no existe para el scanner de Tailwind: la clase nunca se
 * emitiría al bundle. Cada nombre tiene que aparecer literal en el código.
 *
 * Las claves de spacing (`p-sm`, `gap-md`, …) las habilita el bloque
 * `--spacing-*` de `tokens/theme.css`.
 */

type ClassMap = Record<string, string>

const PADDING: ClassMap = {
  xxs: 'p-xxs',
  xs: 'p-xs',
  sm: 'p-sm',
  md: 'p-md',
  lg: 'p-lg',
  xlg: 'p-xlg',
  x1: 'p-x1',
  x2: 'p-x2',
  x3: 'p-x3',
  x4: 'p-x4',
}

const MARGIN: ClassMap = {
  xxs: 'm-xxs',
  xs: 'm-xs',
  sm: 'm-sm',
  md: 'm-md',
  lg: 'm-lg',
  xlg: 'm-xlg',
  x1: 'm-x1',
  x2: 'm-x2',
  x3: 'm-x3',
  x4: 'm-x4',
}

const GAP: ClassMap = {
  xxs: 'gap-xxs',
  xs: 'gap-xs',
  sm: 'gap-sm',
  md: 'gap-md',
  lg: 'gap-lg',
  xlg: 'gap-xlg',
  x1: 'gap-x1',
  x2: 'gap-x2',
  x3: 'gap-x3',
  x4: 'gap-x4',
}

const ROW_GAP: ClassMap = {
  xxs: 'gap-y-xxs',
  xs: 'gap-y-xs',
  sm: 'gap-y-sm',
  md: 'gap-y-md',
  lg: 'gap-y-lg',
  xlg: 'gap-y-xlg',
  x1: 'gap-y-x1',
  x2: 'gap-y-x2',
  x3: 'gap-y-x3',
  x4: 'gap-y-x4',
}

const COLUMN_GAP: ClassMap = {
  xxs: 'gap-x-xxs',
  xs: 'gap-x-xs',
  sm: 'gap-x-sm',
  md: 'gap-x-md',
  lg: 'gap-x-lg',
  xlg: 'gap-x-xlg',
  x1: 'gap-x-x1',
  x2: 'gap-x-x2',
  x3: 'gap-x-x3',
  x4: 'gap-x-x4',
}

/** Se aceptan los dos vocabularios: el de CSS (`flex-start`) y el de Tailwind (`start`). */
const ALIGN: ClassMap = {
  'flex-start': 'items-start',
  start: 'items-start',
  center: 'items-center',
  'flex-end': 'items-end',
  end: 'items-end',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
}

const JUSTIFY: ClassMap = {
  'flex-start': 'justify-start',
  start: 'justify-start',
  center: 'justify-center',
  'flex-end': 'justify-end',
  end: 'justify-end',
  'space-between': 'justify-between',
  'space-around': 'justify-around',
  'space-evenly': 'justify-evenly',
  stretch: 'justify-stretch',
}

const DIRECTION: ClassMap = {
  row: 'flex-row',
  column: 'flex-col',
  'row-reverse': 'flex-row-reverse',
  'column-reverse': 'flex-col-reverse',
}

const WRAP: ClassMap = {
  nowrap: 'flex-nowrap',
  wrap: 'flex-wrap',
  'wrap-reverse': 'flex-wrap-reverse',
}

const GROW: ClassMap = { 0: 'grow-0', 1: 'grow' }
const SHRINK: ClassMap = { 0: 'shrink-0', 1: 'shrink' }

/**
 * `grid-cols-N` emite `repeat(N, minmax(0, 1fr))`, no `repeat(N, 1fr)`.
 * El `minmax(0, …)` es lo que evita que un hijo con contenido ancho (una tabla,
 * un `<pre>`) estire su track y desborde la grilla.
 */
const COLUMNS: ClassMap = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  7: 'grid-cols-7',
  8: 'grid-cols-8',
  9: 'grid-cols-9',
  10: 'grid-cols-10',
  11: 'grid-cols-11',
  12: 'grid-cols-12',
  none: 'grid-cols-none',
  subgrid: 'grid-cols-subgrid',
}

const ROWS: ClassMap = {
  1: 'grid-rows-1',
  2: 'grid-rows-2',
  3: 'grid-rows-3',
  4: 'grid-rows-4',
  5: 'grid-rows-5',
  6: 'grid-rows-6',
  7: 'grid-rows-7',
  8: 'grid-rows-8',
  9: 'grid-rows-9',
  10: 'grid-rows-10',
  11: 'grid-rows-11',
  12: 'grid-rows-12',
  none: 'grid-rows-none',
  subgrid: 'grid-rows-subgrid',
}

const WIDTH: ClassMap = {
  'fit-content': 'w-fit',
  fit: 'w-fit',
  '100%': 'w-full',
  full: 'w-full',
  auto: 'w-auto',
  'max-content': 'w-max',
  'min-content': 'w-min',
}

/** Superset de las props de layout de los tres contenedores. */
export interface LayoutProps {
  padding?: Spacing | string | number
  margin?: Spacing | string | number
  gap?: Spacing | string | number
  rowGap?: Spacing | string | number
  columnGap?: Spacing | string | number
  align?: string
  justify?: string
  direction?: CSSProperties['flexDirection']
  wrap?: CSSProperties['flexWrap']
  grow?: number
  shrink?: number
  columns?: number | string
  rows?: number | string
  width?: string
  right?: boolean
  center?: boolean
  spanGridColumn?: boolean
}

export interface LayoutParts {
  className: string
  /** Solo lo que ninguna clase puede expresar. Vacío en el caso común. */
  style: CSSProperties
}

const lookup = (map: ClassMap, value: unknown): string | undefined =>
  value === undefined || value === null || value === '' ? undefined : map[String(value)]

/**
 * Traduce las props de layout a clases, con estilo inline solo donde no hay clase.
 *
 * Los tres contenedores comparten esta función: sus props son subconjuntos del
 * mismo vocabulario, así que las reglas de precedencia (`center` gana sobre
 * `margin`, un `gap` arbitrario arrastra a sus longhands) se escriben una vez.
 */
export const layoutParts = (props: LayoutProps): LayoutParts => {
  const classes: string[] = []
  const style: Record<string, string | number> = {}

  /** Token → clase; cualquier otra cosa → la propiedad CSS inline. */
  const resolve = (
    value: unknown,
    map: ClassMap,
    property: string,
    toValue: (value: never) => string | number | undefined = (v) => v,
  ): void => {
    if (value === undefined || value === null || value === '') return
    const found = lookup(map, value)
    if (found) {
      classes.push(found)
      return
    }
    const raw = toValue(value as never)
    if (raw !== undefined) style[property] = raw
  }

  resolve(props.padding, PADDING, 'padding', parseMeasure)

  /*
   * `center` gana sobre `margin` — un contenedor centrado no puede además tener
   * un margen horizontal propio. `right` solo empuja por la izquierda, así que
   * sí convive con un `margin`.
   *
   * Si el `margin` cae al escape inline, los flags tienen que caer con él: un
   * `margin` inline le gana en especificidad a `mx-auto` y el centrado se
   * perdería.
   */
  const marginClass = lookup(MARGIN, props.margin)
  const marginInline = props.margin !== undefined && !marginClass

  if (marginInline) style.margin = parseMeasure(props.margin) as string
  else if (marginClass && !props.center) classes.push(marginClass)

  if (props.center) {
    if (marginInline) style.marginInline = 'auto'
    else classes.push('mx-auto')
  } else if (props.right) {
    if (marginInline) style.marginInlineStart = 'auto'
    else classes.push('ms-auto')
  }

  if (props.spanGridColumn) classes.push('col-span-full')

  /*
   * `gap` / `rowGap` / `columnGap` se resuelven en bloque: si uno solo cae al
   * escape inline, el shorthand inline le gana a la clase del longhand y el
   * override se perdería. O los tres por clase, o los tres inline.
   */
  const gaps = [
    [props.gap, GAP, 'gap'],
    [props.rowGap, ROW_GAP, 'rowGap'],
    [props.columnGap, COLUMN_GAP, 'columnGap'],
  ] as const

  const gapsPorClase = gaps.every(([value, map]) => value === undefined || lookup(map, value))

  for (const [value, map, property] of gaps) {
    if (value === undefined) continue
    if (gapsPorClase) classes.push(lookup(map, value) as string)
    else style[property] = parseMeasure(value) as string
  }

  resolve(props.align, ALIGN, 'alignItems')
  resolve(props.justify, JUSTIFY, 'justifyContent')
  resolve(props.direction, DIRECTION, 'flexDirection')
  resolve(props.wrap, WRAP, 'flexWrap')
  resolve(props.grow, GROW, 'flexGrow')
  resolve(props.shrink, SHRINK, 'flexShrink')
  resolve(props.columns, COLUMNS, 'gridTemplateColumns', makeGridLines)
  resolve(props.rows, ROWS, 'gridTemplateRows', makeGridLines)
  resolve(props.width, WIDTH, 'width')

  return { className: classes.join(' '), style: style as CSSProperties }
}
