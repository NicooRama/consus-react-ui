import type { ReactNode } from 'react'
import type { IconProp } from '@fortawesome/fontawesome-svg-core'

import { IconButton, type CustomIconButtonProps } from './IconButton'

export interface ToggleButtonProps extends CustomIconButtonProps {
  /** Whether the toggle is currently enabled. */
  enabled: boolean
  /** Icon shown when `enabled` is true. */
  enabledIcon: IconProp
  /** Icon shown when `enabled` is false. */
  disabledIcon: IconProp
  children?: ReactNode
}

/** An `IconButton` that swaps its icon based on an `enabled` flag. */
export const ToggleButton = ({
  enabled,
  enabledIcon,
  disabledIcon,
  className = '',
  children,
  ...props
}: ToggleButtonProps) => (
  <IconButton icon={enabled ? enabledIcon : disabledIcon} className={className} {...props}>
    {children}
  </IconButton>
)
