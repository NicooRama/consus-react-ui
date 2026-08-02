import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'


import { cx } from '../../utils/cx'
import { Card } from '../card/Card'
import { Icon, type IconInterface } from '../icon/Icon'

export type FormFrameIntent = 'brand' | 'neutral' | 'danger' | 'success' | 'warning' | 'info'

export interface FormFrameProps extends ComponentPropsWithoutRef<'div'> {
  /** Icono dentro del círculo superior. Decorativo por defecto. */
  icon: IconInterface
  intent?: FormFrameIntent
  children?: ReactNode
}

/* Clases literales completas: el scanner de Tailwind no resuelve interpolaciones. */
const ICON_INTENTS: Record<FormFrameIntent, string> = {
  brand: 'text-brand-fg',
  neutral: 'text-neutral-fg',
  danger: 'text-danger-fg',
  success: 'text-success-fg',
  warning: 'text-warning-fg',
  info: 'text-info-fg',
}

/**
 * Tarjeta de formulario con un icono circular montado sobre el borde superior.
 *
 * El SVG hereda el color por `currentColor` en vez de pintar `svg path { fill }`
 * desde un token resuelto en JS, que es lo que hacía v4 y lo que impedía que
 * cambiara de color al invertir el modo.
 */
export const FormFrame = forwardRef<HTMLDivElement, FormFrameProps>(function FormFrame(
  { icon, intent = 'brand', children, className = '', ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx('relative pt-10', className)} {...props}>
      <div
        aria-hidden="true"
        className={cx(
          'circle-icon absolute top-0 left-1/2 z-1 flex size-20 -translate-x-1/2 items-center justify-center',
          'rounded-full border border-[var(--consus-card-border)] bg-surface',
          '[&_svg_path]:fill-current',
          ICON_INTENTS[intent],
        )}
      >
        <Icon data-testid="icon" icon={icon} height={40} width={40} />
      </div>
      {/*
       * `text-center` en la tarjeta, no en cada hijo: el icono ya está centrado
       * sobre el borde, así que el contenido alineado a la izquierda rompía el
       * eje visual. Los hijos que necesiten otra alineación la pisan con su
       * propio `text-left`.
       */}
      <Card className="form-frame-card mx-auto block w-auto max-w-[425px] pt-[calc(30px+var(--consus-space-4))] text-center">
        {children}
      </Card>
    </div>
  )
})
