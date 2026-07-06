import { forwardRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react'
import styled, { css } from 'styled-components'
import { adjustHue, lighten } from 'polished'

import type { ConsusTheme, ThemeColorIndex } from '../../styles/theme.interface'
import { mobileMediaQuery } from '../../styles/common'
import { resolveColor } from '../../utils/theme.utils'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends Omit<ComponentPropsWithoutRef<'button'>, 'color'> {
  /** Theme colour token driving the button, e.g. `"primary.normal"`. */
  color?: ThemeColorIndex
  /** Visual style. `primary` is filled, `secondary` is outlined, `tertiary` is text-only. */
  variant?: ButtonVariant
  /** Size of the button. Defaults to `lg`. */
  size?: ButtonSize
  /** Renders the button in its active/pressed visual state. */
  active?: boolean
  /** Element to render as. Defaults to `button`. */
  tag?: ElementType
  children?: ReactNode
}

interface SizeMetrics {
  fontSize: number
  padY: number
  padX: number
  lineHeight: number
}

/** Resolve size metrics from theme tokens. `md` matches the historical default look. */
const getSize = (theme: ConsusTheme, size: ButtonSize): SizeMetrics => {
  switch (size) {
    case 'sm':
      return {
        fontSize: theme.font.size.xs,
        padY: theme.spacing.xxs,
        padX: theme.spacing.sm,
        lineHeight: theme.spacing.md,
      }
    case 'lg':
      return {
        fontSize: theme.font.size.md,
        padY: theme.spacing.sm,
        padX: theme.spacing.lg,
        lineHeight: theme.spacing.xlg,
      }
    case 'md':
    default:
      return {
        fontSize: theme.font.size.sm,
        padY: theme.spacing.xs,
        padX: theme.spacing.sm,
        lineHeight: theme.spacing.sm * 2,
      }
  }
}

const StyledButton = styled.button<{
  $color: ThemeColorIndex
  $variant: ButtonVariant
  $size: ButtonSize
  $isButtonTag: boolean
}>`
  display: block;
  width: ${({ $isButtonTag }) => ($isButtonTag ? 'auto' : 'fit-content')};
  user-select: none;
  line-height: ${({ theme, $size }) => getSize(theme, $size).lineHeight}px;
  font-size: ${({ theme, $size }) => getSize(theme, $size).fontSize}px;
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  border: 2px solid ${({ theme, $color }) => resolveColor(theme, $color)};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  outline: none;
  padding: ${({ theme, $size }) => `${getSize(theme, $size).padY}px ${getSize(theme, $size).padX}px`};
  cursor: pointer;
  transition-duration: ${({ theme }) => theme.transitionDuration};

  ${mobileMediaQuery} {
    width: 100%;
    justify-content: center;
  }

  &:disabled {
    opacity: 0.5;
    pointer-events: none;
  }

  ${({ theme, $color, $variant }) =>
    $variant === 'primary' &&
    css`
      background-color: ${resolveColor(theme, $color)};
      color: ${theme.colors.textButton};

      &:hover,
      &.active {
        background-color: ${adjustHue(347, resolveColor(theme, $color))};
        border-color: ${adjustHue(347, resolveColor(theme, $color))};
      }

      &:focus,
      &.focus {
        box-shadow: 0 0 0 0.2rem ${lighten(0.2, resolveColor(theme, $color))};
      }
    `}

  ${({ theme, $color, $variant, $size }) =>
    $variant === 'secondary' &&
    css`
      background: transparent;
      color: ${resolveColor(theme, $color)};
      padding-top: ${getSize(theme, $size).padY - 1}px;
      padding-bottom: ${getSize(theme, $size).padY - 1}px;

      &:hover,
      &.active {
        background-color: ${adjustHue(347, resolveColor(theme, $color))};
        border-color: ${adjustHue(347, resolveColor(theme, $color))};
        color: ${theme.colors.textButton};
      }

      &:focus,
      &.focus {
        box-shadow: 0 0 0 0.2rem ${lighten(0.2, resolveColor(theme, $color))};
      }
    `}

  ${({ theme, $color, $variant }) =>
    $variant === 'tertiary' &&
    css`
      background: transparent;
      border-color: transparent;
      color: ${resolveColor(theme, $color)};

      &:hover,
      &.active {
        text-decoration: underline;
      }

      &:focus,
      &.focus {
        box-shadow: 0 0 0 0.2rem ${lighten(0.2, resolveColor(theme, $color))};
      }
    `}
`

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    tag = 'button',
    onClick,
    children,
    active = false,
    className = '',
    color = 'primary.normal',
    disabled = false,
    variant = 'primary',
    size = 'md',
    type = 'button',
    ...props
  },
  ref,
) {
  return (
    <StyledButton
      ref={ref}
      as={tag}
      type={type}
      className={`${className} ${active ? 'active' : ''} ${variant}`.trim()}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
      $color={color}
      $variant={variant}
      $size={size}
      $isButtonTag={tag === 'button'}
      {...props}
    >
      {children}
    </StyledButton>
  )
})
