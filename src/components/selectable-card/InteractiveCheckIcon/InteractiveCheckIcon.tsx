import { faCheckCircle } from '@fortawesome/free-solid-svg-icons'

import { Icon, type IconProps } from '../../icon/Icon'
import { fontAwesomeToIcon } from '../../icon/icon.utils'
import { cx } from '../../../utils/cx'

export interface InteractiveCheckIconProps extends Omit<IconProps, 'icon'> {
  /** Con `true`, el check aparece con fade + escala. */
  active?: boolean
}

const checkIcon = fontAwesomeToIcon(faCheckCircle)

/**
 * Check que aparece sobre una `SelectableCard` seleccionada.
 *
 * Decorativo: el estado de selección lo comunica el control que lo contiene
 * (`aria-pressed` / `aria-selected`). Anunciarlo dos veces es ruido.
 */
export const InteractiveCheckIcon = ({
  active = false,
  className = '',
  ...props
}: InteractiveCheckIconProps) => (
  <Icon
    icon={checkIcon}
    intent="brand"
    aria-hidden="true"
    className={cx(
      'absolute top-1 right-1 transition-all duration-[var(--consus-dur-slow)]',
      active ? 'scale-100 opacity-100' : 'scale-80 opacity-0',
      className,
    )}
    {...props}
  />
)
