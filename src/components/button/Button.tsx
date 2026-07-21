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
  padX: number
  height: number
}

/**
 * Field content line box, matching the equivalently-sized `Input`/`Select`
 * (see `Select`'s `minHeight`).
 */
const FIELD_CONTENT_HEIGHT = 16

/**
 * Outer height per size, mirroring the input model:
 * `content line + 2×vertical padding + 2×1px border`, where the vertical
 * padding token is `spacing[size]` (`sm`→8, `md`→12, `lg`→16) — exactly what
 * `Input` and `Select` use. The button renders `border-box` with a 2px border,
 * so that border is absorbed into this height and the outer size stays
 * identical to a same-size `Input`/`Select`.
 */
const fieldHeight = (theme: ConsusTheme, size: ButtonSize): number =>
  FIELD_CONTENT_HEIGHT + theme.spacing[size] * 2 + 2

/** Resolve size metrics from theme tokens. `md` matches the historical default look. */
const getSize = (theme: ConsusTheme, size: ButtonSize): SizeMetrics => {
  switch (size) {
    case 'sm':
      return {
        fontSize: theme.font.size.xs,
        padX: theme.spacing.sm,
        height: fieldHeight(theme, size),
      }
    case 'lg':
      return {
        fontSize: theme.font.size.md,
        padX: theme.spacing.lg,
        height: fieldHeight(theme, size),
      }
    case 'md':
    default:
      return {
        fontSize: theme.font.size.sm,
        padX: theme.spacing.sm,
        height: fieldHeight(theme, size),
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
  box-sizing: border-box;
  width: ${({ $isButtonTag }) => ($isButtonTag ? 'auto' : 'fit-content')};
  height: ${({ theme, $size }) => getSize(theme, $size).height}px;
  user-select: none;
  /* Fill the content box (height − 2×2px border) so the label centres vertically. */
  line-height: ${({ theme, $size }) => getSize(theme, $size).height - 4}px;
  font-size: ${({ theme, $size }) => getSize(theme, $size).fontSize}px;
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  border: 2px solid ${({ theme, $color }) => resolveColor(theme, $color)};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  outline: none;
  padding: ${({ theme, $size }) => `0 ${getSize(theme, $size).padX}px`};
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

  ${({ theme, $color, $variant }) =>
    $variant === 'secondary' &&
    css`
      background: transparent;
      color: ${resolveColor(theme, $color)};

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
