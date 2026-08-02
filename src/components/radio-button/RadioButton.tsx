import { forwardRef, type ComponentPropsWithoutRef, type ReactNode, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../utils/cx'

import { ButtonWrapper } from '../button-wrapper/ButtonWrapper'

const StyledButtonWrapper = forwardRef<
  ComponentRef<typeof ButtonWrapper>,
  ComponentProps<typeof ButtonWrapper>
>(function StyledButtonWrapper({ className = '', ...props }, ref) {
  return <ButtonWrapper ref={ref} className={cx('consus-radio-button-styled-button-wrapper', className)} {...props} />
})

export interface RadioButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'children'> {
  children?: ReactNode
  checked?: boolean
  onCheck: () => void
  className?: string
  disabled?: boolean
}

export const RadioButton = forwardRef<HTMLButtonElement, RadioButtonProps>(function RadioButton(
  { children, checked, onCheck, className = '', disabled, ...props },
  ref,
) {
  return (
    <StyledButtonWrapper
      ref={ref}
      className={`radio ${className} ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''}`}
      onClick={!disabled ? onCheck : () => {}}
      {...props}
    >
      <div className="box">
        <div className="icon"></div>
      </div>
      {children}
    </StyledButtonWrapper>
  )
})
