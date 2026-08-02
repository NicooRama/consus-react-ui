import { faEdit } from '@fortawesome/free-regular-svg-icons'

import { IconButton, type CustomIconButtonProps } from './IconButton'
import { cx } from '../../utils/cx'

/** Un `IconButton` con el icono de editar fijo, en el color de advertencia. */
export const EditButton = ({ children, className = '', ...props }: CustomIconButtonProps) => (
  <IconButton
    icon={faEdit}
    intent="warning"
    aria-label={children ? undefined : 'Editar'}
    className={cx('[&.mini]:px-0.5', className)}
    {...props}
  >
    {children}
  </IconButton>
)
