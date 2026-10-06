import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type StatusProgressIntent = 'info' | 'success' | 'warning' | 'danger'

export interface StatusProgressProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** En qué anda: "Cargando productos…", "Listo para pagar". */
  label: ReactNode
  /** Avance de 0 a 100. */
  value: number
  intent?: StatusProgressIntent
  /** Está corriendo: el ícono es un spinner y la barra tiene un brillo que avanza. */
  busy?: boolean
  /** Oculta el porcentaje (en un error, el número no dice nada útil). */
  hideValue?: boolean
  /** Nombre accesible de la barra: "Avance de Carrefour". */
  progressLabel?: string
}

const SOLID: Record<StatusProgressIntent, string> = {
  info: 'bg-info-solid text-fg-on-info-solid',
  success: 'bg-success-solid text-fg-on-success-solid',
  warning: 'bg-warning-solid text-fg-on-warning-solid',
  danger: 'bg-danger-solid text-fg-on-danger-solid',
}

const BAR: Record<StatusProgressIntent, string> = {
  info: 'bg-info-solid',
  success: 'bg-success-solid',
  warning: 'bg-warning-solid',
  danger: 'bg-danger-solid',
}

const TEXT: Record<StatusProgressIntent, string> = {
  info: 'text-fg',
  success: 'text-success-fg',
  warning: 'text-warning-fg',
  danger: 'text-danger-fg',
}

/* Cambian de forma además de color, como en `Alert`. */
const ICONS: Record<StatusProgressIntent, ReactNode> = {
  info: <path d="M12 16v-4M12 8h.01" />,
  success: <path d="m6 12.5 4 4L18 8" />,
  warning: <path d="M12 7v6M12 17h.01" />,
  danger: <path d="M12 6v7M12 18h.01" />,
}

/**
 * El estado de una tarea entre varias que corren a la vez: qué está haciendo,
 * cuánto lleva y una barra.
 *
 * ─── Contra `StatusBanner` y `ProgressBar` ───────────────────────────────────
 * `StatusBanner` es el titular de una pantalla que sigue UN proceso. Este es una
 * línea dentro de una fila, para cuando hay varios lado a lado y se comparan de
 * un vistazo. `ProgressBar` es solo la barra: acá van juntos el estado en texto
 * y su ícono, que es lo que se lee primero cuando algo falla.
 */
export const StatusProgress = forwardRef<HTMLDivElement, StatusProgressProps>(function StatusProgress(
  { label, value, intent = 'info', busy = false, hideValue = false, progressLabel, className = '', ...props },
  ref,
) {
  const percent = Math.round(Math.min(Math.max(value, 0), 100))
  return (
    <div ref={ref} className={cx('flex min-w-0 flex-col gap-1.5', className)} {...props}>
      <div className="flex items-center justify-between gap-sm">
        <span className="flex min-w-0 items-center gap-xs">
          <span
            aria-hidden="true"
            className={cx('relative flex size-4.5 flex-none items-center justify-center rounded-full', SOLID[intent])}
          >
            {busy && (
              <span className={cx('absolute inset-0 rounded-full opacity-40 motion-safe:animate-ping', BAR[intent])} />
            )}
            {busy ? (
              <span className="relative size-2.5 rounded-full border-2 border-current/40 border-t-current motion-safe:animate-spin" />
            ) : (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                {ICONS[intent]}
              </svg>
            )}
          </span>
          <span role="status" className={cx('truncate text-sm font-bold', TEXT[intent])}>
            {label}
          </span>
        </span>
        {!hideValue && <span className="flex-none text-xs font-bold text-fg-muted">{percent}%</span>}
      </div>
      <div
        role="progressbar"
        aria-label={progressLabel}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 overflow-hidden rounded-full bg-line-muted"
      >
        <div
          className={cx(
            'h-full rounded-full transition-[width] duration-[var(--consus-dur-normal)]',
            BAR[intent],
            busy &&
              'motion-safe:animate-pulse bg-[linear-gradient(90deg,transparent_0,rgb(255_255_255/0.25)_20px,transparent_40px)] bg-[length:40px_100%]',
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
})
