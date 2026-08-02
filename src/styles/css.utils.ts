/**
 * Utilidades de scroll.
 *
 * ─── Qué cambió en v5 ────────────────────────────────────────────────────────
 * Eran mixins de styled-components: fragmentos `css` que solo servían
 * interpolados dentro de otro bloque styled. Ahora son NOMBRES DE CLASE
 * (definidos en `styles/scroll.css`), así que se usan con `className`, con
 * `cx()`, o con el motor de estilos que use el consumidor.
 *
 * Las firmas se mantienen — incluido el parámetro `theme`, ahora ignorado — para
 * que el código existente siga compilando. Se limpian en v6.
 */

export interface ScrollBarOptions {
  /** Grosor de la barra. Se aplica como `--consus-scrollbar-size`. */
  size?: string
  /** Sombra del track. Se aplica como `--consus-scrollbar-shadow`. */
  boxShadow?: string
  /** Color del thumb. Se aplica como `--consus-scrollbar-color`. */
  color?: string
  /** @deprecated El radio sale del token `--consus-radius-lg`. */
  radius?: string
}

/** Contenedor con scroll horizontal. */
export const cssHorizontalScroll = 'consus-scroll-x'

/**
 * Barra de scroll estilizada.
 *
 * Con opciones devuelve solo la clase; para personalizar tamaño o color, setear
 * las custom properties en el elemento:
 *
 * ```tsx
 * <div className={cssScrollBar()} style={{ '--consus-scrollbar-size': '6px' }} />
 * ```
 */
export const cssScrollBar = (_options: ScrollBarOptions = {}): string => 'consus-scrollbar'

/** Barra de scroll fina y sin sombra. */
export const discreetScrollBar = (): string =>
  'consus-scrollbar consus-scrollbar-discreet'

/** Carrusel horizontal con barra discreta. */
export const swiperScrollBar = (): string =>
  'consus-scroll-x consus-scrollbar consus-scrollbar-discreet consus-swiper'
