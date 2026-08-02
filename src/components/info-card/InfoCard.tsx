import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import {
  faCircleCheck,
  faCircleExclamation,
  faCircleInfo,
  faTriangleExclamation,
  faXmark,
} from '@fortawesome/free-solid-svg-icons'

import type { ConsusIntent, Size } from '../../utils/types'
import { Icon, type IconInterface } from '../icon/Icon'
import { fontAwesomeToIcon } from '../icon/icon.utils'
import { cx } from '../../utils/cx'

export interface InfoCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  /** Intención del aviso. Elige color, icono y — si `live` — el rol ARIA. */
  intent?: ConsusIntent
  /** Encabezado opcional. Sin él, el mensaje va solo. */
  title?: string
  /** Texto del aviso. Alternativamente se puede pasar `children`. */
  message?: string
  /** Contenido enriquecido. Tiene prioridad sobre `message`. */
  children?: ReactNode
  /** Icono propio, o `false` para no mostrar ninguno. */
  icon?: IconInterface | false
  /** Acción al pie: normalmente un `Button` con `variant="link"`. */
  action?: ReactNode
  /** Muestra la × de cerrar. Requiere `dismissLabel`. */
  onDismiss?: () => void
  dismissLabel?: string
  /**
   * El aviso apareció como respuesta a una acción del usuario.
   *
   * Lo convierte en región viva: `alert` para `danger`/`warning` (interrumpe),
   * `status` para el resto (espera a que el lector termine). Por defecto es
   * `note`: un aviso estático que se anuncia como región viva al cargar la
   * página es ruido, y peor todavía si interrumpe.
   */
  live?: boolean
  /** Tamaño del texto. */
  size?: Size
}

const DEFAULT_ICONS: Record<ConsusIntent, IconInterface> = {
  brand: fontAwesomeToIcon(faCircleInfo),
  neutral: fontAwesomeToIcon(faCircleInfo),
  info: fontAwesomeToIcon(faCircleInfo),
  success: fontAwesomeToIcon(faCircleCheck),
  warning: fontAwesomeToIcon(faTriangleExclamation),
  danger: fontAwesomeToIcon(faCircleExclamation),
}

/*
 * Clases literales completas: el scanner de Tailwind no resuelve interpolaciones.
 *
 * El borde de acento va en `border-s` (lógico), así que se invierte solo en RTL.
 */
const SURFACES: Record<ConsusIntent, string> = {
  brand: 'bg-brand-soft border-s-brand-solid text-brand-fg',
  neutral: 'bg-neutral-soft border-s-neutral-solid text-neutral-fg',
  info: 'bg-info-soft border-s-info-solid text-info-fg',
  success: 'bg-success-soft border-s-success-solid text-success-fg',
  warning: 'bg-warning-soft border-s-warning-solid text-warning-fg',
  danger: 'bg-danger-soft border-s-danger-solid text-danger-fg',
}

const TEXT_SIZES: Record<Size, string> = {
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
 * Aviso contextual (callout).
 *
 * ─── Qué cambió respecto de v4 ───────────────────────────────────────────────
 * Era una `Card` en grid, fija en `info`, con el mensaje como única prop. Ahora:
 *
 *   · los seis intents, cada uno con su icono y su par de contraste validado;
 *   · `title` + contenido, en vez de una sola línea;
 *   · slot de acción y botón de cerrar opcional;
 *   · rol ARIA correcto según si el aviso es estático o apareció por una acción.
 *
 * No usa `Card`: una card es una superficie con elevación y borde neutro; un
 * callout es una franja teñida con acento lateral. Compartían el markup pero no
 * el rol visual, y eso obligaba a pisar la mitad de los estilos de `Card`.
 */
export const InfoCard = forwardRef<HTMLDivElement, InfoCardProps>(function InfoCard(
  {
    intent = 'info',
    title,
    message,
    children,
    icon,
    action,
    onDismiss,
    dismissLabel,
    live = false,
    size = 'sm',
    className = '',
    ...props
  },
  ref,
) {
  const resolvedIcon = icon === false ? null : (icon ?? DEFAULT_ICONS[intent])
  const isUrgent = intent === 'danger' || intent === 'warning'
  const role = live ? (isUrgent ? 'alert' : 'status') : 'note'

  if (import.meta.env?.DEV && onDismiss && !dismissLabel) {
    console.error(
      '[consus-ui] <InfoCard onDismiss> necesita `dismissLabel`: una × sin nombre accesible no dice qué cierra.',
    )
  }

  return (
    <div
      ref={ref}
      role={role}
      aria-live={live ? (isUrgent ? 'assertive' : 'polite') : undefined}
      className={cx(
        'flex w-full items-start gap-2 rounded-md border-s-4 p-3',
        SURFACES[intent],
        className,
      )}
      {...props}
    >
      {resolvedIcon && (
        /* `mt-px` alinea el icono con la primera línea de texto, no con el bloque. */
        <Icon icon={resolvedIcon} intent={intent} width={18} height={18} className="mt-px shrink-0" />
      )}

      <div className={cx('flex min-w-0 flex-1 flex-col gap-1', TEXT_SIZES[size])}>
        {title && <p className="m-0 font-semibold">{title}</p>}
        {/* El cuerpo baja a `fg-default`: el color de intent se reserva para el
            título y el icono, que es donde comunica sin costar legibilidad. */}
        {(children ?? message) && (
          <div className="m-0 text-fg-default">{children ?? message}</div>
        )}
        {action && <div className="mt-1">{action}</div>}
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="relative -me-1 -mt-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 touch-target"
        >
          <Icon icon={fontAwesomeToIcon(faXmark)} intent={intent} width={14} height={14} />
        </button>
      )}
    </div>
  )
})
