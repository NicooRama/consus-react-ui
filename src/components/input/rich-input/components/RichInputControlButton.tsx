import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from 'react'
import type { MouseEvent } from 'react'
import { cx } from '../../../../utils/cx'

import { Icon } from '../../../icon/Icon'
import type { IconInterface } from '../../../icon/icons'

export interface RichInputControlButtonProps {
  active: boolean
  label: string
  icon: IconInterface
  onMouseDown: (e: MouseEvent<HTMLSpanElement>) => void
}

const ControlButton = forwardRef<ComponentRef<'span'>, ComponentPropsWithoutRef<'span'>>(
  function ControlButton({ className = '', ...props }, ref) {
    return <span ref={ref} className={cx('consus-rich-input-control-button-control-button', className)} {...props} />
  },
)

/** A single toolbar toggle rendered as an `Icon`, highlighted when `active`. */
export const RichInputControlButton = ({
  label,
  icon,
  active,
  onMouseDown,
}: RichInputControlButtonProps) => (
  <ControlButton onMouseDown={onMouseDown} role="button" aria-label={label} aria-pressed={active}>
    <Icon icon={icon} intent={active ? 'brand' : 'neutral'} width={16} height={16} title={label} />
  </ControlButton>
)
