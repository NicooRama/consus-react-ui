import {
  forwardRef,
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
} from 'react'
import styled from 'styled-components'

import { ButtonWrapper } from '../button-wrapper/ButtonWrapper'
import { Icon, type IconProps } from '../icon/Icon'
import { icons } from '../icon/icons'

const StyledButtonWrapper = styled(ButtonWrapper)`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.primary.normal};
  display: flex;
  gap: ${({ theme }) => theme.spacing.xs}px;
  align-items: center;
  position: relative;

  &.disabled .square {
    background-color: ${({ theme }) => theme.colors.disabled};
  }

  .icon {
    background-color: white;
    border-radius: 4px;
    border: 1px solid ${({ theme }) => theme.colors.inputs.border};
    width: 17px;
    height: 17px;
    cursor: pointer;

    path {
      fill: ${({ theme }) => theme.colors.primary.normal};
    }

    &:focus {
      border-color: ${({ theme }) => theme.colors.primary.normal};
    }
  }

  .check-label {
    color: ${({ theme }) => theme.colors.text};
    text-align: left;
  }

  &.disabled .icon {
    cursor: default;

    path {
      fill: ${({ theme }) => theme.colors.disabled};
    }
  }
`

export interface CheckboxProps extends Omit<ComponentPropsWithoutRef<'button'>, 'onChange' | 'children'> {
  checked?: boolean
  disabled?: boolean
  children?: ReactNode
  onChange?: (checked: boolean) => void
  className?: string
  handleLabelClick?: boolean
  /** Props forwarded to the inner check `Icon`. */
  iconProps?: Partial<IconProps>
}

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  {
    checked = false,
    disabled = false,
    children,
    onChange = () => {},
    className = '',
    handleLabelClick = true,
    iconProps,
    ...props
  },
  ref,
) {
  const [checkedState, setChecked] = useState(checked)

  useEffect(() => {
    setChecked(checked)
  }, [checked])

  const toggleCheck = (e: MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    if (!disabled) {
      onChange(!checkedState)
      setChecked(!checkedState)
    }
  }

  const toggleLabel = handleLabelClick ? toggleCheck : () => {}

  return (
    <StyledButtonWrapper
      ref={ref}
      data-testid="checkbox"
      className={`${className}  ${disabled ? 'disabled' : ''} ${checkedState ? 'checked' : ''} ${
        children ? 'have-children' : ''
      }`}
      onClick={toggleLabel}
      {...props}
    >
      <div className="icon" onClick={toggleCheck}>
        {checkedState && (
          <Icon data-testid="check-icon" icon={icons.check} width={18} height={18} {...iconProps} />
        )}
      </div>
      <div data-testid="check-label" className="check-label" onClick={toggleLabel}>
        {children}
      </div>
    </StyledButtonWrapper>
  )
})
