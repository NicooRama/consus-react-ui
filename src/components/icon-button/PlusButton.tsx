import { faPlus } from '@fortawesome/free-solid-svg-icons'

import { IconButton, type CustomIconButtonProps } from './IconButton'

/** An `IconButton` with a fixed plus icon. */
export const PlusButton = ({ children, className = '', ...props }: CustomIconButtonProps) => (
  <IconButton icon={faPlus} className={className} {...props}>
    {children}
  </IconButton>
)
