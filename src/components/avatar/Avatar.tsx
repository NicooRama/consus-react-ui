import { forwardRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import type { ConsusIntent } from '../../utils/types'
import { getInitials } from '../app-sidebar/appSidebar.utils'

export type AvatarSize = 'sm' | 'md' | 'lg'

/** Presencia. `none` no dibuja nada. */
export type AvatarStatus = 'none' | 'online' | 'busy' | 'away' | 'offline'

export interface AvatarProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'> {
  /**
   * Nombre de la persona o la entidad. Es obligatorio aunque haya foto.
   *
   * De acá salen las iniciales Y el texto alternativo de la imagen. Pedirlo
   * siempre es lo que evita el avatar sin nombre accesible: con `src` suelto,
   * un lector anuncia "imagen" y nada más.
   */
  name: string
  src?: string
  size?: AvatarSize
  /** Tinte del respaldo de iniciales. Sirve para distinguir personas en una lista. */
  intent?: ConsusIntent
  status?: AvatarStatus
  /** Nombre accesible del punto de estado. Sin esto el estado es solo color. */
  statusLabel?: string
}

const SIZES: Record<AvatarSize, string> = {
  sm: 'size-7 text-[11px]',
  md: 'size-9 text-[13px]',
  lg: 'size-11 text-[15px]',
}

const DOT_SIZES: Record<AvatarSize, string> = {
  sm: 'size-2.5',
  md: 'size-3',
  lg: 'size-[13px]',
}

/**
 * El respaldo va tintado y no gris.
 *
 * Un avatar sin foto en gris se lee como "vacío" o "cargando". Con el tinte del
 * intent se lee como "esta persona no tiene foto", que es lo que pasa.
 */
const TINTS: Record<ConsusIntent, string> = {
  brand: 'bg-brand-soft text-brand-fg',
  neutral: 'bg-neutral-soft text-neutral-fg',
  success: 'bg-success-soft text-success-fg',
  warning: 'bg-warning-soft text-warning-fg',
  danger: 'bg-danger-soft text-danger-fg',
  info: 'bg-info-soft text-info-fg',
}

const STATUS_FILL: Record<Exclude<AvatarStatus, 'none'>, string> = {
  online: 'bg-success-solid',
  busy: 'bg-danger-solid',
  away: 'bg-warning-solid',
  offline: 'bg-line-strong',
}

const STATUS_TEXT: Record<Exclude<AvatarStatus, 'none'>, string> = {
  online: 'En línea',
  busy: 'Ocupado',
  away: 'Ausente',
  offline: 'Desconectado',
}

/**
 * Avatar de una persona o entidad.
 *
 * ─── Por qué iniciales y no un ícono ─────────────────────────────────────────
 * El respaldo genérico de "personita" es idéntico para todos, así que en una
 * lista de ocho personas sin foto no distingue a nadie. Las iniciales sí.
 *
 * ─── Qué pasa si la imagen falla ─────────────────────────────────────────────
 * Vuelve a las iniciales. Un `<img>` roto deja un ícono de imagen cortada del
 * navegador, que es peor que no haber intentado: el estado degradado tiene que
 * verse como el estado sin foto, no como un error.
 *
 * El punto de estado lleva `statusLabel` y no comunica solo por color (WCAG
 * 1.4.1); el borde del color de la superficie es lo que lo despega del avatar
 * cuando los dos son claros.
 */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  {
    name,
    src,
    size = 'md',
    intent = 'brand',
    status = 'none',
    statusLabel,
    className = '',
    ...props
  },
  ref,
) {
  const [broken, setBroken] = useState(false)
  const showImage = src !== undefined && src !== '' && !broken

  return (
    <span
      ref={ref}
      className={cx('relative inline-flex flex-none', className)}
      {...props}
    >
      <span
        className={cx(
          'inline-flex items-center justify-center overflow-hidden rounded-full font-bold select-none',
          SIZES[size],
          TINTS[intent],
        )}
      >
        {showImage ? (
          <img
            src={src}
            alt={name}
            onError={() => setBroken(true)}
            className="size-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{getInitials(name)}</span>
        )}
      </span>

      {status !== 'none' && (
        <span
          role="status"
          aria-label={statusLabel ?? STATUS_TEXT[status]}
          className={cx(
            'absolute right-0 bottom-0 rounded-full border-2 border-surface',
            DOT_SIZES[size],
            STATUS_FILL[status],
          )}
        />
      )}

      {/* Cuando hay imagen, el `alt` ya nombra. Cuando hay iniciales, no: "MG"
          leído en voz alta no es un nombre, así que el nombre real va acá. */}
      {!showImage && <span className="sr-only">{name}</span>}
    </span>
  )
})

export interface AvatarGroupProps extends ComponentPropsWithoutRef<'div'> {
  /** Se muestran los primeros `max`; el resto se resume en un contador. */
  people: { name: string; src?: string; intent?: ConsusIntent }[]
  max?: number
  size?: AvatarSize
  children?: ReactNode
}

/**
 * Pila de avatares.
 *
 * El corte por `max` no es estético: apilar quince avatares con solapamiento
 * negativo deja ver una tajada de cada uno, que no identifica a nadie y ocupa
 * más que el contador.
 *
 * Es una `<ul>` porque es una lista: el lector anuncia cuántos son antes de
 * empezar a leerlos.
 */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { people, max = 4, size = 'md', className = '', ...props },
  ref,
) {
  const shown = people.slice(0, max)
  const rest = people.length - shown.length

  return (
    <div ref={ref} className={cx('flex items-center', className)} {...props}>
      <ul className="m-0 flex list-none items-center p-0">
        {shown.map((person) => (
          <li key={person.name} className="-ml-2.5 first:ml-0">
            <Avatar
              name={person.name}
              src={person.src}
              size={size}
              intent={person.intent ?? 'brand'}
              className="rounded-full ring-2 ring-surface"
            />
          </li>
        ))}
      </ul>
      {rest > 0 && (
        <span
          className={cx(
            '-ml-2.5 inline-flex items-center justify-center rounded-full font-bold',
            'bg-neutral-soft text-neutral-fg ring-2 ring-surface',
            SIZES[size],
          )}
        >
          +{rest}
        </span>
      )}
    </div>
  )
})
