import { forwardRef, type ComponentPropsWithoutRef, type ReactNode, type ComponentRef, type ComponentProps } from 'react'
import { cx } from '../../utils/cx'

import { ButtonWrapper } from '../button-wrapper/ButtonWrapper'

const StyledButtonWrapper = forwardRef<
  ComponentRef<typeof ButtonWrapper>,
  ComponentProps<typeof ButtonWrapper>
>(function StyledButtonWrapper({ className = '', ...props }, ref) {
  return <ButtonWrapper ref={ref} className={cx('consus-radio-button-styled-button-wrapper', className)} {...props} />
})

export type RadioButtonVariant = 'plain' | 'bordered'

export interface RadioButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'children'> {
  children?: ReactNode
  checked?: boolean
  onCheck: () => void
  /**
   * `plain` (default) es el radio suelto: el punto y su etiqueta, sin chrome.
   *
   * `bordered` lo encierra en un marco y marca la selección en el marco además
   * del punto. Sirve cuando las opciones son la elección principal de la
   * pantalla: el target pasa a ser la píldora entera y no un punto de 12px, que
   * es lo que hace usable una lista de opciones en touch.
   */
  variant?: RadioButtonVariant
  className?: string
  disabled?: boolean
}

export const RadioButton = forwardRef<HTMLButtonElement, RadioButtonProps>(function RadioButton(
  { children, checked, onCheck, variant = 'plain', className = '', disabled, ...props },
  ref,
) {
  return (
    <StyledButtonWrapper
      ref={ref}
      className={cx(
        'radio',
        variant === 'bordered' && 'bordered',
        checked && 'checked',
        disabled && 'disabled',
        className,
      )}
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
