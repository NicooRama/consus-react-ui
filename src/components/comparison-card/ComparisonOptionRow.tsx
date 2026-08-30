import { type CSSProperties, type MouseEventHandler, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { Badge } from '../badge/Badge'
import { Text } from '../text/Text'

/**
 * Cómo se lee la fila dentro de la comparación.
 *
 * `best` es el ganador — y solo lo hay cuando hay algo que ganar: con una sola
 * opción disponible, o con todas empatadas, marcar una es inventar una
 * diferencia que no existe. Esa decisión es de quien arma los datos; la fila solo
 * la pinta.
 */
export type ComparisonOptionState = 'best' | 'default' | 'unavailable'

export interface ComparisonOptionRowProps {
  /** Quién ofrece: el logo de la tienda, el nombre del plan, la marca. */
  leading: ReactNode
  /** El valor que se compara, ya formateado. Ausente cuando no hay oferta. */
  value?: ReactNode
  /** El valor sin el descuento, tachado al lado del vigente. */
  compareAtValue?: ReactNode
  /** Línea chica bajo el valor: el precio llevado a su unidad de referencia. */
  caption?: ReactNode
  /**
   * Condiciones de la oferta (promos, medios de pago).
   *
   * Se muestra la primera y el resto se cuenta en una pastilla. Dejarlas
   * envolver hacía que cada fila midiera distinto y la tarjeta se estirara sin
   * control — que es exactamente lo que rompe la comparación en horizontal.
   */
  tags?: string[]
  /** Cuántas etiquetas se muestran antes de contar el resto. */
  maxVisibleTags?: number
  state?: ComparisonOptionState
  /** Qué decir cuando no hay valor: "sin stock", "no disponible en tu zona". */
  unavailableLabel?: ReactNode
  /** La marca del ganador. En texto además del color: el color solo no se lee. */
  bestLabel?: string
  /**
   * A dónde lleva la fila ENTERA. El precio es lo que se mira justo antes de ir
   * a comprar, así que el destino es la fila y no solo el logo.
   */
  href?: string
  onClick?: MouseEventHandler<HTMLElement>
  /** Nombre accesible del destino: "Ver Café La Virginia 250g en Coto". */
  'aria-label'?: string
  className?: string
}

/**
 * Una opción dentro de una `ComparisonCard`: quién, cuánto y en qué condiciones.
 *
 * ─── Por qué todas las filas miden lo mismo ──────────────────────────────────
 * El alto no puede depender de si la opción tiene promo, precio de referencia o
 * stock. Si dependiera, los valores de cada tarjeta arrancarían a distinta
 * altura y la grilla dejaría de leerse en horizontal — que es la única razón por
 * la que existe una grilla de comparación.
 *
 * El piso lo fija la tarjeta en `--consus-comparison-row-min-h`, por arriba del
 * contenido más alto de la densidad elegida, y el contenido va centrado.
 *
 * ─── El borde del ganador no se pisa en hover ────────────────────────────────
 * Es lo único que lo distingue: cambiarlo al pasar el mouse sería sacarle la
 * marca justo cuando lo están por clickear.
 */
export const ComparisonOptionRow = ({
  leading,
  value,
  compareAtValue,
  caption,
  tags = [],
  maxVisibleTags = 1,
  state = 'default',
  unavailableLabel = 'No disponible',
  bestLabel = 'MEJOR',
  href,
  onClick,
  className = '',
  ...props
}: ComparisonOptionRowProps): ReactNode => {
  const isBest = state === 'best'
  const isUnavailable = state === 'unavailable'
  const visibleTags = tags.slice(0, maxVisibleTags)
  const hiddenTags = tags.slice(maxVisibleTags)
  const isLink = !!href

  const rowClass = cx(
    /* Cada rama trae su propio fondo Y su propio borde: `cx` no resuelve
       utilidades en conflicto, así que dos `bg-*` en la misma cadena se pisan
       según el orden del CSS, no según el orden de la llamada. */
    'flex items-center gap-md rounded-lg border p-sm no-underline',
    'min-h-[var(--consus-comparison-row-min-h,64px)]',
    isUnavailable && 'border-dashed border-line bg-canvas',
    !isUnavailable && isBest && 'border-success-line bg-success-soft',
    !isUnavailable && !isBest && 'border-line-muted bg-surface',
    isLink && 'cursor-pointer',
    isLink && !isBest && 'transition-colors hover:border-line-strong',
    className,
  )

  const content = (
    <>
      <div className="flex min-w-[92px] flex-none items-center gap-sm">
        {leading}
        {isBest && (
          <Text tag="span" size="xxs" weight="bold" intent="success" className="tracking-wider">
            {bestLabel}
          </Text>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col items-end gap-[3px]">
        {isUnavailable ? (
          <Text tag="span" size="xs" weight="semiBold" color="subtle">
            {unavailableLabel}
          </Text>
        ) : (
          <>
            <div className="flex flex-wrap items-baseline justify-end gap-xs">
              <Text
                tag="span"
                size="lg"
                weight="bold"
                leading="none"
                color={isBest ? undefined : 'solid'}
                intent={isBest ? 'success' : undefined}
              >
                {value}
              </Text>
              {compareAtValue && (
                <Text tag="span" size="xs" color="subtle" className="line-through">
                  {compareAtValue}
                </Text>
              )}
            </div>
            {caption && (
              <Text tag="span" size="xxs" color="muted">
                {caption}
              </Text>
            )}
            {visibleTags.length > 0 && (
              <div className="flex w-full min-w-0 items-center justify-end gap-xs">
                {visibleTags.map((tag) => (
                  /* `title` y no un tooltip de la librería: el tooltip arrastraría
                     `react-tooltip` —un peer opcional— a cualquier proyecto que
                     use una comparación. */
                  <Badge
                    key={tag}
                    intent="brand"
                    size="xs"
                    shape="rounded"
                    bordered
                    title={tag}
                    className="min-w-0 truncate"
                  >
                    {tag}
                  </Badge>
                ))}
                {hiddenTags.length > 0 && (
                  <Badge
                    intent="brand"
                    size="xs"
                    shape="rounded"
                    bordered
                    title={hiddenTags.join(' · ')}
                    className="flex-none"
                  >
                    +{hiddenTags.length}
                  </Badge>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </>
  )

  /* Sin destino no hay a dónde ir y la fila queda como un bloque de lectura. Un
     `<a>` sin `href` no es enfocable ni accionable: sería un link que el teclado
     no alcanza. */
  if (!isLink) {
    return (
      <div className={rowClass} onClick={onClick} {...props}>
        {content}
      </div>
    )
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" onClick={onClick} className={rowClass} {...props}>
      {content}
    </a>
  )
}

/** El alto de fila recomendado según qué muestre la comparación. */
export const COMPARISON_ROW_MIN_HEIGHT = { compact: 64, comfortable: 84 } as const

export const comparisonRowStyle = (minHeight: number | string): CSSProperties =>
  ({
    '--consus-comparison-row-min-h': typeof minHeight === 'number' ? `${minHeight}px` : minHeight,
  }) as CSSProperties
