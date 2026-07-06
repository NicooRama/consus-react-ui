import type { ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconProp } from '@fortawesome/fontawesome-svg-core'

import type { ThemeColorIndex } from '../../styles/theme.interface'
import { resolveColor } from '../../utils/theme.utils'
import { ButtonWrapper } from '../button-wrapper/ButtonWrapper'

const StyledButtonWrapper = styled(ButtonWrapper)<{ $color: ThemeColorIndex }>`
  z-index: 1;
  background: white;
  border-radius: 50px;
  font-size: 22px;
  cursor: pointer;
  transition-duration: 0.15s;

  svg {
    display: flex;
  }

  path {
    transition: 0.3s;
    fill: #0000004f;
  }

  &:hover path {
    fill: ${({ $color, theme }) => resolveColor(theme, $color)};
  }

  &.active path {
    fill: ${({ $color, theme }) => resolveColor(theme, $color)};
  }

  &.on-corner {
    position: absolute;
    right: -10px;
    top: -10px;
  }
`

export interface InteractiveButtonProps
  extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  /** FontAwesome icon to render. */
  icon: IconProp
  active?: boolean
  color?: ThemeColorIndex
  /** Position the button in the top-right corner (absolutely positioned). */
  onCorner?: boolean
}

/** An unstyled circular button wrapping a FontAwesome icon that fills with `color` on hover/active. */
export const InteractiveButton = ({
  icon,
  color = 'primary.normal',
  onCorner = false,
  active = false,
  className = '',
  ...props
}: InteractiveButtonProps) => (
  <StyledButtonWrapper
    className={`${onCorner ? 'on-corner' : ''} ${active ? 'active' : ''} ${className}`.trim()}
    $color={color}
    {...props}
  >
    <FontAwesomeIcon icon={icon} />
  </StyledButtonWrapper>
)
