import { type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { cx } from '../../utils/cx'
import { Text } from '../text/Text'

export type NewEntityCardLayout = 'grid' | 'row'

const PlusIcon = (): ReactNode => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export interface NewEntityCardProps {
  /**
   * Qué se crea, en imperativo: "Crear lista de productos", "Agregar productos".
   * Es la acción, no un rótulo.
   */
  title?: string
  /** Qué se gana creándolo. Con un título claro, sobra. */
  description?: string
  /** A dónde lleva. Con `to` renderiza un `<Link>`; con `onClick`, un `<button>`. */
  to?: string
  onClick?: () => void
  /** Se reemplaza el `+` por el icono que identifique a lo que se crea. */
  icon?: ReactNode
  /**
   * `grid` es una baldosa más de la grilla, apilada y centrada; `row` es una fila
   * al final de una lista.
   */
  layout?: NewEntityCardLayout
  /**
   * Alto mínimo en `grid`. Iguala la baldosa a las tarjetas vecinas: más bajo, la
   * última fila de la grilla queda con un escalón.
   */
  minHeight?: number | string
  className?: string
  'data-testid'?: string
}

/**
 * El atajo para crear algo, con la forma de un lugar más de la grilla.
 *
 * Va AL FINAL del listado y no en una barra aparte: el momento en que alguien
 * quiere crear otra lista es justo después de mirar las que ya tiene, y ahí es
 * donde está el ojo. Un botón "Nuevo" en el encabezado obliga a volver arriba.
 *
 * ─── Por qué el borde punteado ───────────────────────────────────────────────
 * Es un HUECO, no contenido: dice "acá podría haber una más" sin competir por
 * atención con las que ya existen. Con el mismo borde sólido de una tarjeta real,
 * a la vista es una tarjeta más y hay que leerla para descubrir que no lo es.
 *
 * Por lo mismo no se monta sobre `Card`: una `Card` es una superficie con
 * contenido, y esto es su ausencia.
 *
 * ─── Qué cambió en v5.1 ──────────────────────────────────────────────────────
 * Era una `Card` sólida con la descripción a la izquierda y un `PlusButton` a la
 * derecha, o sea que el único punto accionable era el botón: clickear la tarjeta
 * no hacía nada, y en una grilla de tarjetas que sí son clickeables eso se
 * aprende a los tropezones. Ahora el elemento entero es el control.
 *
 * La API vieja (`description` + `onClick`) sigue compilando: sin `title`, la
 * descripción pasa a ser el título.
 */
export const NewEntityCard = ({
  title,
  description,
  to,
  onClick,
  icon,
  layout = 'grid',
  minHeight = 200,
  className = '',
  ...props
}: NewEntityCardProps): ReactNode => {
  if (import.meta.env?.DEV && !title && !description) {
    console.error('[consus-ui] <NewEntityCard> necesita `title`: sin texto no dice qué crea.')
  }

  /* Compatibilidad con la API de v5.0, donde el único texto era `description`. */
  const heading = title ?? description
  const caption = title ? description : undefined

  const isGrid = layout === 'grid'

  const shell = cx(
    'flex items-center gap-md rounded-xl border border-dashed border-line bg-surface no-underline',
    'cursor-pointer text-start transition-colors',
    /* El hover tiñe apenas la tarjeta con `plain-hover` y no con `soft`: el
       círculo del icono YA es `soft`, así que con el mismo tono el icono
       desaparece dentro del fondo justo cuando se lo está por clickear. */
    'hover:border-brand-line hover:bg-[var(--consus-bg-brand-plain-hover)]',
    isGrid
      ? 'min-h-[var(--consus-new-entity-min-h)] flex-col justify-center p-xlg text-center'
      : 'px-lg py-md',
    className,
  )

  const style = isGrid
    ? ({
        '--consus-new-entity-min-h':
          typeof minHeight === 'number' ? `${minHeight}px` : minHeight,
      } as CSSProperties)
    : undefined

  const content = (
    <>
      <span
        aria-hidden="true"
        className="flex size-[44px] flex-none items-center justify-center rounded-full border border-brand-line bg-brand-soft text-brand-fg"
      >
        {icon ?? <PlusIcon />}
      </span>
      <span className={cx('flex flex-col gap-xxs', isGrid ? 'items-center' : 'items-start')}>
        <Text tag="span" size="sm" weight="bold" intent="brand">
          {heading}
        </Text>
        {caption && (
          <Text tag="span" size="xs" color="subtle" align={isGrid ? 'center' : 'left'}>
            {caption}
          </Text>
        )}
      </span>
    </>
  )

  /* Con descripción, el nombre accesible se declara entero y con separador: si se
     dejara salir de la concatenación de los dos textos, el lector anuncia
     "Crear listaElegí productos…" pegado — depende de si el motor inserta un
     espacio entre dos nodos inline, y jsdom y Chrome no coinciden. Cumple WCAG
     2.5.3: el nombre contiene al texto visible. */
  const label = caption ? `${heading}. ${caption}` : undefined

  if (to) {
    return (
      <Link to={to} aria-label={label} className={shell} style={style} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} aria-label={label} className={shell} style={style} {...props}>
      {content}
    </button>
  )
}
