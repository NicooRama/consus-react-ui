import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'

export type StatusBannerIntent = 'info' | 'success' | 'warning' | 'danger'

export interface StatusBannerProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  intent?: StatusBannerIntent
  /**
   * Hay algo corriendo: el ícono pasa a ser un spinner con un pulso alrededor.
   * Es lo que distingue "esto está pasando ahora" de "esto ya pasó", que con el
   * mismo color se leerían igual.
   */
  busy?: boolean
  title: ReactNode
  description?: ReactNode
  /**
   * Lo que va a la derecha y baja abajo en pantallas angostas: el avance
   * (`ProgressBar` con su rótulo) o una acción.
   */
  aside?: ReactNode
  /** Reemplaza el ícono de la intención. */
  icon?: ReactNode
}

const SHELL: Record<StatusBannerIntent, string> = {
  info: 'border-info-line bg-info-soft',
  success: 'border-success-line bg-success-soft',
  warning: 'border-warning-line bg-warning-soft',
  danger: 'border-danger-line bg-danger-soft',
}

const BADGE: Record<StatusBannerIntent, string> = {
  info: 'bg-info-solid text-fg-on-info-solid',
  success: 'bg-success-solid text-fg-on-success-solid',
  warning: 'bg-warning-solid text-fg-on-warning-solid',
  danger: 'bg-danger-solid text-fg-on-danger-solid',
}

/* Cambian de forma además de color, por la misma razón que en `Alert`. */
const ICONS: Record<StatusBannerIntent, ReactNode> = {
  info: <path d="M12 16v-4M12 8h.01" />,
  success: <path d="m6 12.5 4 4L18 8" />,
  warning: <path d="M12 7v6M12 17h.01" />,
  danger: <path d="M16 8l-8 8M8 8l8 8" />,
}

/**
 * El estado de un proceso, arriba de todo lo que depende de él.
 *
 * ─── Contra `Alert` ──────────────────────────────────────────────────────────
 * `Alert` es un aviso que acompaña a la pantalla. Este es el titular: dice en
 * qué anda la cosa que la pantalla muestra (un pedido armándose, una
 * importación corriendo) y cuánto falta. Por eso es más grande, lleva el avance
 * a la vista y cambia de intención a medida que el proceso avanza en vez de
 * aparecer y desaparecer.
 *
 * ─── Accesibilidad ───────────────────────────────────────────────────────────
 * Es una región `status` (`alert` en `danger`): cuando el título cambia, el
 * lector lo anuncia sin que el usuario tenga que volver a buscarlo. El pulso
 * del ícono se apaga con `prefers-reduced-motion`.
 */
export const StatusBanner = forwardRef<HTMLDivElement, StatusBannerProps>(function StatusBanner(
  { intent = 'info', busy = false, title, description, aside, icon, className = '', ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      role={intent === 'danger' ? 'alert' : 'status'}
      aria-busy={busy || undefined}
      className={cx('flex flex-wrap items-center gap-md rounded-xl border px-lg py-md', SHELL[intent], className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cx('relative flex size-9 flex-none items-center justify-center rounded-full', BADGE[intent])}
      >
        {busy && (
          <span className={cx('absolute inset-0 rounded-full opacity-40 motion-safe:animate-ping', BADGE[intent])} />
        )}
        {busy ? (
          <span className="relative size-3.5 rounded-full border-2 border-current/40 border-t-current motion-safe:animate-spin" />
        ) : (
          icon ?? (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {ICONS[intent]}
            </svg>
          )
        )}
      </span>

      <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-0.5">
        <strong className="text-md font-bold text-fg">{title}</strong>
        {description !== undefined && <span className="text-sm text-pretty text-fg-muted">{description}</span>}
      </div>

      {aside !== undefined && <div className="flex max-w-[280px] flex-[1_1_200px] flex-col gap-1.5">{aside}</div>}
    </div>
  )
})
