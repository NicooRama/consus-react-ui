import type { MouseEvent } from 'react'
import styled from 'styled-components'

import { Icon } from '../../../icon/Icon'
import type { IconInterface } from '../../../icon/icons'

export interface RichInputControlButtonProps {
  active: boolean
  label: string
  icon: IconInterface
  onMouseDown: (e: MouseEvent<HTMLSpanElement>) => void
}

const ControlButton = styled.span`
  cursor: pointer;
  display: inline-flex;
`

/** A single toolbar toggle rendered as an `Icon`, highlighted when `active`. */
export const RichInputControlButton = ({
  label,
  icon,
  active,
  onMouseDown,
}: RichInputControlButtonProps) => (
  <ControlButton onMouseDown={onMouseDown} role="button" aria-label={label} aria-pressed={active}>
    <Icon icon={icon} color={active ? 'primary.darken' : 'gray.darken'} width={16} height={16} title={label} />
  </ControlButton>
)
