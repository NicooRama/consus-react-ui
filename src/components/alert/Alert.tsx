import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

import { cx } from '../../utils/cx'
import { CloseButton } from '../overlay/CloseButton'

export type AlertIntent = 'info' | 'success' | 'warning' | 'danger'

export interface AlertProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title'> {
  intent?: AlertIntent
  /** Una línea. Si no entra en una línea, es cuerpo y no título. */
  title: ReactNode
  children?: ReactNode
  /** Como mucho dos. Más acciones y esto es un panel, no un aviso. */
  actions?: ReactNode
  /** Muestra la X. Solo para avisos que el usuario puede decidir ignorar. */
  onDismiss?: () => void
  dismissLabel?: string
}

const SHELL: Record<AlertIntent, string> = {
  info: 'border-info-line bg-info-soft',
  success: 'border-success-line bg-success-soft',
  warning: 'border-warning-line bg-warning-soft',
  danger: 'border-danger-line bg-danger-soft',
}

const TITLE: Record<AlertIntent, string> = {
  info: 'text-info-fg',
  success: 'text-success-fg',
  warning: 'text-warning-fg',
  danger: 'text-danger-fg',
}

/**
 * El ícono nunca es la única señal del tipo de aviso.
 *
 * Cambia de forma además de color — círculo, triángulo, cruz — para que se
 * distinga en escala de grises y con daltonismo (WCAG 1.4.1). Es la misma
 * razón por la que el título va con su propio color: el borde solo no alcanza.
 */
const ICONS: Record<AlertIntent, ReactNode> = {
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </>
  ),
  success: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.5 2.5L16 9.5" />
    </>
  ),
  warning: (
    <>
      <path d="M12 4l9 16H3z" />
      <path d="M12 10v4M12 17h.01" />
    </>
  ),
  danger: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 9l-6 6M9 9l6 6" />
    </>
  ),
}

/**
 * Aviso en el flujo de la página.
 *
 * ─── Contra el toast ─────────────────────────────────────────────────────────
 * El `Alert` persiste y vive donde importa; el toast se va solo. La diferencia
 * decide dónde poner cada cosa: un error que hay que resolver nunca va en un
 * toast, porque desaparece antes de que se pueda leer o actuar. Un "guardado"
 * nunca va en un `Alert`, porque queda ocupando lugar para siempre.
 *
 * ─── `role` según urgencia ───────────────────────────────────────────────────
 * `danger` sale como `role="alert"`, que interrumpe lo que el lector esté
 * diciendo. El resto es `role="status"`, que espera una pausa. Poner todo como
 * `alert` entrena a ignorarlo, que es el mismo problema que tiene abusar del
 * rojo en pantalla.
 */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  {
    intent = 'info',
    title,
    children,
    actions,
    onDismiss,
    dismissLabel = 'Descartar',
    className = '',
    ...props
  },
  ref,
) {
  return (
    <div
      ref={ref}
      role={intent === 'danger' ? 'alert' : 'status'}
      className={cx('flex gap-md rounded-lg border p-md', SHELL[intent], className)}
      {...props}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={cx('mt-px flex-none', TITLE[intent])}
      >
        {ICONS[intent]}
      </svg>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <strong className={cx('text-sm font-bold', TITLE[intent])}>{title}</strong>
        {children !== undefined && <div className="text-xs text-fg-muted">{children}</div>}
        {actions !== undefined && <div className="mt-0.5 flex flex-wrap gap-sm">{actions}</div>}
      </div>

      {onDismiss !== undefined && (
        <CloseButton
          aria-label={dismissLabel}
          onClick={onDismiss}
          className={cx('size-6.5', TITLE[intent])}
        />
      )}
    </div>
  )
})
