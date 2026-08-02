import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconProp } from '@fortawesome/fontawesome-svg-core'

import type { ConsusIntent } from '../../utils/types'
import { cx } from '../../utils/cx'
import { Button, type ButtonVariant, type ButtonSize } from '../button/Button'

export interface IconButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  /** Icono de FontAwesome a renderizar. */
  icon: IconProp
  size?: ButtonSize
  intent?: ConsusIntent
  variant?: ButtonVariant
  /** Versión compacta. */
  mini?: boolean
  /** Redondea el botón. */
  circle?: boolean
  /** Clase extra sobre el `<FontAwesomeIcon>` interno. */
  iconClass?: string
  children?: ReactNode
}

/** Un `IconButton` sin la prop `icon`, para construir botones de icono fijo. */
export type CustomIconButtonProps = Omit<IconButtonProps, 'icon'>

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    className = '',
    icon,
    iconClass = '',
    mini = false,
    circle = false,
    children,
    intent = 'brand',
    variant = 'primary',
    ...props
  },
  ref,
) {
  const hasChildren = !!children

  return (
    <Button
      ref={ref}
      intent={intent}
      variant={variant}
      /*
       * Un botón solo-icono no tiene texto, así que sin `aria-label` no tiene
       * nombre accesible. `Button` ya avisa en desarrollo cuando falta.
       */
      iconOnly={!hasChildren}
      className={cx(
        'flex flex-wrap items-center gap-2',
        circle && 'rounded-full',
        // `mini` achica el control por debajo del tamaño `sm`: se compensa con
        // el área táctil expandida que `Button` ya aplica en punteros gruesos.
        mini && 'min-h-0 px-1 py-0.5 text-xxs',
        circle && 'circle',
        mini && 'mini',
        hasChildren && 'with-children',
        className,
      )}
      {...props}
    >
      <FontAwesomeIcon
        icon={icon}
        aria-hidden="true"
        className={cx('icon', iconClass, hasChildren && 'with-brother')}
      />
      {hasChildren ? <span className="children inline-flex">{children}</span> : null}
    </Button>
  )
})
