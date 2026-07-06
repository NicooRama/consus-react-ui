import { faMinus } from '@fortawesome/free-solid-svg-icons'

import { IconButton, type CustomIconButtonProps } from './IconButton'

/** An `IconButton` with a fixed minus icon. */
export const MinusButton = ({ children, className = '', ...props }: CustomIconButtonProps) => (
  <IconButton icon={faMinus} className={className} {...props}>
    {children}
  </IconButton>
)
