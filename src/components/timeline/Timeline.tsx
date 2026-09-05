import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import type { ConsusIntent } from '../../utils/types'

export interface TimelineEvent {
  id: string
  title: ReactNode
  /** Cuándo pasó. Va como texto ya formateado: el formato es del consumidor. */
  meta?: ReactNode
  children?: ReactNode
  intent?: ConsusIntent
}

export interface TimelineProps extends ComponentPropsWithoutRef<'ol'> {
  events: TimelineEvent[]
}

const DOTS: Record<ConsusIntent, string> = {
  brand: 'bg-brand-solid',
  neutral: 'bg-line-strong',
  success: 'bg-success-solid',
  warning: 'bg-warning-solid',
  danger: 'bg-danger-solid',
  info: 'bg-info-solid',
}

/**
 * Línea de tiempo de eventos.
 *
 * ─── Por qué `<ol>` ──────────────────────────────────────────────────────────
 * El orden ES la información: "primero A, después B" es lo que se está
 * contando. Una `<ul>` diría que da igual el orden, y un lector no anunciaría
 * la posición de cada evento.
 *
 * ─── La línea vertical ───────────────────────────────────────────────────────
 * Se dibuja con un `::before` sobre el `<li>` y no como un elemento aparte, y
 * el último la corta. Así el trazo termina en el último punto en vez de colgar
 * hacia abajo insinuando que hay más.
 *
 * El punto de color va acompañado del texto del evento: nunca es la única
 * señal de qué pasó.
 */
export const Timeline = forwardRef<HTMLOListElement, TimelineProps>(function Timeline(
  { events, className = '', ...props },
  ref,
) {
  return (
    <ol ref={ref} className={cx('m-0 flex list-none flex-col p-0', className)} {...props}>
      {events.map((event, index) => {
        const last = index === events.length - 1
        return (
          <li key={event.id} className="flex gap-md">
            <span className="flex flex-none flex-col items-center gap-1">
              <span
                aria-hidden="true"
                className={cx('mt-1 size-2.5 rounded-full', DOTS[event.intent ?? 'neutral'])}
              />
              {!last && <span aria-hidden="true" className="w-px flex-1 bg-line" />}
            </span>
            <span className={cx('flex flex-col gap-0.5', last ? '' : 'pb-md')}>
              <span className="text-sm font-semibold text-fg">{event.title}</span>
              {event.meta !== undefined && (
                <span className="text-xxs text-fg-subtle">{event.meta}</span>
              )}
              {event.children !== undefined && (
                <span className="mt-1 text-xs text-fg-muted">{event.children}</span>
              )}
            </span>
          </li>
        )
      })}
    </ol>
  )
})
