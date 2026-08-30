import type { CSSProperties } from 'react'

import type { ConsusIntent, Size, Weight } from '../../utils/types'
import { INTENT_FG } from '../intent'
import { parseFontSize, parseFontWeight } from './style.utils'

/**
 * Tipografía como CLASES de Tailwind.
 *
 * Es el gemelo de `box.classes.ts` para el texto, y sigue la misma regla:
 * **token conocido → clase; valor arbitrario → estilo inline**.
 *
 * ─── Por qué esto importa más acá que en los contenedores ────────────────────
 * Hasta v5.0.5 `Text` resolvía TODO a un objeto `style`. Un estilo inline le
 * gana en especificidad a cualquier clase, así que estas tres cosas —todas
 * razonables— no funcionaban:
 *
 *     <Text className="text-fg-muted">…</Text>        // el color no cambiaba
 *     <Text className="text-lg">…</Text>              // el tamaño no cambiaba
 *     <Card className="[&_p]:text-center">…</Card>    // la alineación no bajaba
 *
 * El propio código de la librería lo esquivaba pasando `size`/`color` como prop
 * en vez de por clase, y los consumidores terminaban escribiendo `!important`.
 * Con clases, `className` vuelve a ser la última palabra, que es lo que
 * cualquiera espera de un componente de React.
 *
 * ─── Por qué los nombres están escritos enteros ──────────────────────────────
 * `` `text-${size}` `` no existe para el scanner de Tailwind: la clase nunca se
 * emitiría al bundle. Cada nombre tiene que aparecer literal en el código.
 */

type ClassMap = Record<string, string>

/** Habilitadas por el bloque `--text-*` de `tokens/theme.css`. */
const SIZE: ClassMap = {
  xxs: 'text-xxs',
  xs: 'text-xs',
  sm: 'text-sm',
  md: 'text-md',
  lg: 'text-lg',
  xlg: 'text-xlg',
  xxlg: 'text-xxlg',
  xxxlg: 'text-xxxlg',
}

/**
 * `regular` mapea a `font-normal`: el nombre de Consus es `regular` y el de
 * Tailwind es `normal`, y el token `--font-weight-normal` ya apunta a
 * `--consus-weight-regular`.
 */
const WEIGHT: ClassMap = {
  light: 'font-light',
  regular: 'font-normal',
  semiBold: 'font-semibold',
  bold: 'font-bold',
}

/** Los dos vocabularios: el de CSS (`start`/`left`) y el de Tailwind. */
const ALIGN: ClassMap = {
  left: 'text-left',
  start: 'text-left',
  center: 'text-center',
  right: 'text-right',
  end: 'text-right',
  justify: 'text-justify',
}

const LEADING: ClassMap = {
  tight: 'leading-tight',
  snug: 'leading-snug',
  normal: 'leading-normal',
  relaxed: 'leading-relaxed',
  none: 'leading-none',
}

/** Recorte a N renglones. Tailwind emite `line-clamp-*` de fábrica. */
const LINES: ClassMap = {
  1: 'line-clamp-1',
  2: 'line-clamp-2',
  3: 'line-clamp-3',
  4: 'line-clamp-4',
  5: 'line-clamp-5',
  6: 'line-clamp-6',
}

/**
 * Los dos alias tipográficos, resueltos a sus tokens semánticos.
 *
 * Sin `color` NI `intent` no se emite nada y el texto HEREDA del contenedor.
 * Emitir `fg-default` por defecto rompía todo bloque con fondo propio —el
 * sidebar, un callout— porque el contenedor no podía darle color a su texto.
 */
const COLOR: ClassMap = {
  solid: 'text-fg',
  fade: 'text-fg-subtle',
  muted: 'text-fg-muted',
  subtle: 'text-fg-subtle',
  inverse: 'text-fg-inverse',
  'on-solid': 'text-fg-on-solid',
  disabled: 'text-fg-disabled',
}

export type TextAlign = 'left' | 'start' | 'center' | 'right' | 'end' | 'justify'
export type TextLeading = 'tight' | 'snug' | 'normal' | 'relaxed' | 'none'
export type TextColorToken = keyof typeof COLOR

export interface TextStyleProps {
  size?: Size | string | number
  weight?: Weight | string | number
  /** Alias tipográfico. Pisado por `intent`. */
  color?: TextColorToken
  intent?: ConsusIntent
  align?: TextAlign | string
  leading?: TextLeading
  /** Recorta a N renglones con puntos suspensivos. */
  lines?: 1 | 2 | 3 | 4 | 5 | 6
  /** Recorta a UN renglón. `lines={1}` hace lo mismo; esto es el nombre corto. */
  truncate?: boolean
  uppercase?: boolean
  underline?: boolean
  /** Corta menos feo los renglones: evita dejar una palabra sola en el último. */
  pretty?: boolean
  /** Ancho máximo cómodo de lectura (~65 caracteres). */
  prose?: boolean
  nowrap?: boolean
}

export interface TextParts {
  className: string
  /** Solo lo que ninguna clase puede expresar. Vacío en el caso común. */
  style: CSSProperties
}

const lookup = (map: ClassMap, value: unknown): string | undefined =>
  value === undefined || value === null || value === '' ? undefined : map[String(value)]

/** Traduce las props tipográficas a clases, con estilo inline solo donde no hay clase. */
export const textParts = (props: TextStyleProps): TextParts => {
  const classes: string[] = []
  const style: Record<string, string | number> = {}

  const sizeClass = lookup(SIZE, props.size)
  if (sizeClass) classes.push(sizeClass)
  else if (props.size !== undefined) style.fontSize = parseFontSize(props.size as Size)

  const weightClass = lookup(WEIGHT, props.weight)
  if (weightClass) classes.push(weightClass)
  else if (props.weight !== undefined) style.fontWeight = parseFontWeight(props.weight as Weight)

  /* `intent` pisa a `color`: es la señal semántica y gana sobre el alias. */
  if (props.intent) classes.push(INTENT_FG[props.intent])
  else {
    const colorClass = lookup(COLOR, props.color)
    if (colorClass) classes.push(colorClass)
  }

  const alignClass = lookup(ALIGN, props.align)
  if (alignClass) classes.push(alignClass)
  else if (props.align) style.textAlign = props.align

  const leadingClass = lookup(LEADING, props.leading)
  if (leadingClass) classes.push(leadingClass)

  /* `truncate` y `line-clamp` son mecanismos distintos —`text-overflow` contra
     `-webkit-box`— y aplicados juntos se pelean. Gana el explícito. */
  const linesClass = lookup(LINES, props.lines)
  if (linesClass) classes.push(linesClass)
  else if (props.truncate) classes.push('truncate')

  if (props.uppercase) classes.push('uppercase')
  if (props.underline) classes.push('underline')
  if (props.pretty) classes.push('text-pretty')
  if (props.prose) classes.push('max-w-prose')
  if (props.nowrap) classes.push('whitespace-nowrap')

  return { className: classes.join(' '), style: style as CSSProperties }
}
