import { faTrashAlt } from '@fortawesome/free-regular-svg-icons'

import { IconButton, type CustomIconButtonProps } from './IconButton'

/** An `IconButton` with a fixed trash icon — a circular, secondary, error-coloured button. */
export const TrashButton = ({ children, className = '', ...props }: CustomIconButtonProps) => (
  <IconButton
    circle
    icon={faTrashAlt}
    variant="secondary"
    color="error.normal"
    className={className}
    {...props}
  >
    {children}
  </IconButton>
)
