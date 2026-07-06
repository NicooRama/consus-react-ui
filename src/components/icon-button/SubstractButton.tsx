import { faMinus } from '@fortawesome/free-solid-svg-icons'

import { IconButton, type CustomIconButtonProps } from './IconButton'

/** An `IconButton` with a fixed minus icon in the error colour. */
export const SubstractButton = ({ children, className = '', ...props }: CustomIconButtonProps) => (
  <IconButton icon={faMinus} color="error.normal" className={className} {...props}>
    {children}
  </IconButton>
)
