import type { ComponentPropsWithoutRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconProp } from '@fortawesome/fontawesome-svg-core'

import type { ConsusIntent } from '../../utils/types'
import { ButtonWrapper } from '../button-wrapper/ButtonWrapper'
import { INTENT_ACTIVE_FILL, INTENT_HOVER_FILL } from '../../styles/intent'
import { cx } from '../../utils/cx'

export interface InteractiveButtonProps
  extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  /** Icono de FontAwesome a renderizar. */
  icon: IconProp
  active?: boolean
  intent?: ConsusIntent
  /** Posiciona el botón en la esquina superior derecha. */
  onCorner?: boolean
}

/**
 * Botón circular sin chrome que se colorea al hover o al estar activo.
 *
 * El color del icono sale de un mapa de clases por intent. En v4 era un token
 * arbitrario (), lo que permitía combinaciones sin
 * contraste garantizado.
 *
 * Al ser solo-icono necesita `aria-label`; `aria-pressed` comunica el estado.
 */
export const InteractiveButton = ({
  icon,
  intent = 'brand',
  onCorner = false,
  active = false,
  className = '',
  style,
  ...props
}: InteractiveButtonProps) => (
  <ButtonWrapper
    aria-pressed={active}
    className={cx(
      'z-1 rounded-full bg-surface text-[22px]',
      'transition-[color] duration-[var(--consus-dur-fast)] touch-target',
      '[&_svg]:flex [&_path]:transition-[fill] [&_path]:duration-[var(--consus-dur-slow)]',
      '[&_path]:fill-fg-subtle',
      INTENT_HOVER_FILL[intent],
      active && cx('active', INTENT_ACTIVE_FILL[intent]),
      // Una sola clase de posicionamiento: `.relative` se emite después de
      // `.absolute`, así que tenerlas juntas dejaba el botón sin posicionar.
      onCorner ? 'on-corner absolute -top-2.5 -right-2.5' : 'relative',
      className,
    )}
    style={style}
    {...props}
  >
    <FontAwesomeIcon icon={icon} aria-hidden="true" />
  </ButtonWrapper>
)
