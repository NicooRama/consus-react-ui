import styled, { css } from 'styled-components'
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons'

import { Icon, type IconProps } from '../../icon/Icon'
import { fontAwesomeToIcon } from '../../icon/icon.utils'

export interface InteractiveCheckIconProps extends Omit<IconProps, 'icon'> {
  /** When `true`, the check icon fades/scales in. */
  active?: boolean
}

export const InteractiveCheckIcon = styled(Icon)
  .withConfig({ shouldForwardProp: (prop) => prop !== 'active' })
  .attrs({ icon: fontAwesomeToIcon(faCheckCircle), color: 'primary.normal' } as const)<InteractiveCheckIconProps>`
  position: absolute;
  top: 4px;
  right: 4px;

  opacity: 0;
  transform: scale(0.8);
  transition: all 0.3s ease;

  ${({ active }) =>
    active &&
    css`
      opacity: 1;
      transform: scale(1);
    `}
`
