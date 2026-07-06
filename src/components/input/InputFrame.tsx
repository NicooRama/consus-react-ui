import type { ReactNode } from 'react'
import styled, { css } from 'styled-components'

export interface InputFrameProps {
  label?: string
  helperText?: string
  errorText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  required?: boolean
  disabled?: boolean
  htmlFor?: string
  helperId?: string
  children: ReactNode
}

const Root = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`

const StyledLabel = styled.label`
  font-size: ${({ theme }) => theme.font.size.xs}px;
  color: ${({ theme }) => theme.input?.textColor ?? theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.xxs}px;
`

const RequiredMark = styled.span`
  color: ${({ theme }) => theme.input?.borderError ?? theme.colors.error.normal};
  margin-left: 2px;
`

const Wrapper = styled.div.withConfig({
  shouldForwardProp: (prop) => !['hasLeftIcon', 'hasRightIcon', 'hasError', 'isDisabled'].includes(prop),
})<{
  hasLeftIcon: boolean
  hasRightIcon: boolean
  hasError: boolean
  isDisabled: boolean
}>`
  position: relative;

  ${({ hasLeftIcon }) =>
    hasLeftIcon &&
    css`
      && input {
        padding-left: 40px;
      }
    `}

  ${({ hasRightIcon }) =>
    hasRightIcon &&
    css`
      && input {
        padding-right: 45px;
      }
    `}

  ${({ hasError, theme }) =>
    hasError &&
    css`
      && input {
        border-color: ${theme.input?.borderError ?? theme.colors.error.normal};
      }
    `}

  ${({ isDisabled }) =>
    isDisabled &&
    css`
      pointer-events: none;
    `}
`

const LeftIconContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;
`

export const InputRightIconContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 1;

  &:hover svg path {
    cursor: pointer;
    fill: ${({ theme }) => theme.colors.gray.darken};
  }
`

const HelperTextSpan = styled.span.withConfig({
  shouldForwardProp: (prop) => prop !== 'isError',
})<{ isError: boolean }>`
  font-size: ${({ theme }) => theme.font.size.xxs}px;
  margin-top: ${({ theme }) => theme.spacing.xxs}px;
  color: ${({ isError, theme }) =>
    isError ? (theme.input?.borderError ?? theme.colors.error.normal) : (theme.input?.helper ?? theme.colors.gray.darken)};
`

/** Field scaffolding: label, left/right icon slots, error/helper text, wrapping a control. */
export const InputFrame = ({
  label,
  helperText,
  errorText,
  leftIcon,
  rightIcon,
  required = false,
  disabled,
  htmlFor,
  helperId,
  children,
}: InputFrameProps) => {
  const hasError = !!errorText
  const helperContent = errorText ?? helperText

  return (
    <Root>
      {label && (
        <StyledLabel htmlFor={htmlFor}>
          {label}
          {required && <RequiredMark aria-hidden="true">*</RequiredMark>}
        </StyledLabel>
      )}
      <Wrapper
        hasLeftIcon={!!leftIcon}
        hasRightIcon={!!rightIcon}
        hasError={hasError}
        isDisabled={!!disabled}
        aria-disabled={disabled || undefined}
      >
        {leftIcon && <LeftIconContainer>{leftIcon}</LeftIconContainer>}
        {children}
        {rightIcon && <InputRightIconContainer>{rightIcon}</InputRightIconContainer>}
      </Wrapper>
      {helperContent && (
        <HelperTextSpan id={helperId} isError={hasError}>
          {helperContent}
        </HelperTextSpan>
      )}
    </Root>
  )
}
