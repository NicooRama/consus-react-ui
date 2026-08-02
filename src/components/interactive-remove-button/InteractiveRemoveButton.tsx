import { faTimesCircle } from '@fortawesome/free-regular-svg-icons'

import { InteractiveButton, type InteractiveButtonProps } from '../interactive-button/InteractiveButton'

export type InteractiveRemoveButtonProps = Omit<InteractiveButtonProps, 'icon'>

/** An `InteractiveButton` with a fixed times-circle icon in the error colour. */
export const InteractiveRemoveButton = ({
  className = '',
  ...props
}: InteractiveRemoveButtonProps) => (
  <InteractiveButton
    intent="danger"
    icon={faTimesCircle}
    className={className}
    {...props}
  />
)
