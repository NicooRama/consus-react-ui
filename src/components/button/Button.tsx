import { forwardRef, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react'
import styled, { css } from 'styled-components'
import { adjustHue, lighten } from 'polished'

import type { ConsusTheme, FieldSizeTokens, ThemeColorIndex } from '../../styles/theme.interface'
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

/**
 * Resolve the button's padding + font tokens from the dedicated
 * `theme.button.sizes` map (decoupled from `spacing`). Falls back to a
 * `spacing`/`font`-derived shape — the historical default look — only when a
 * consumer theme omits the tokens.
 */
const resolveButtonSize = (theme: ConsusTheme, size: ButtonSize): FieldSizeTokens => {
  const tokens = theme.button?.sizes?.[size]
  if (tokens) return tokens
  return {
    paddingY: theme.spacing[size],
    paddingX: size === 'lg' ? theme.spacing.lg : theme.spacing.sm,
    fontSize: size === 'sm' ? theme.font.size.xs : size === 'lg' ? theme.font.size.md : theme.font.size.sm,
  }
}

/**
 * Outer height per size: `fieldContentHeight + 2×paddingY + 2px border`. The
 * button renders `border-box` with a 2px border absorbed into this height, so
 * its outer size stays identical to a same-size `Input`/`Select` — which share
 * the same `fieldContentHeight` and, in the shipped theme, the same `paddingY`.
 */
const buttonHeight = (theme: ConsusTheme, size: ButtonSize): number =>
  theme.fieldContentHeight + resolveButtonSize(theme, size).paddingY * 2 + 2

const StyledButton = styled.button<{
  $color: ThemeColorIndex
  $variant: ButtonVariant
  $size: ButtonSize
  $isButtonTag: boolean
}>`
  display: block;
  box-sizing: border-box;
  width: ${({ $isButtonTag }) => ($isButtonTag ? 'auto' : 'fit-content')};
  height: ${({ theme, $size }) => buttonHeight(theme, $size)}px;
  user-select: none;
  /* Fill the content box (height − 2×2px border) so the label centres vertically. */
  line-height: ${({ theme, $size }) => buttonHeight(theme, $size) - 4}px;
  font-size: ${({ theme, $size }) => resolveButtonSize(theme, $size).fontSize}px;
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  border: 2px solid ${({ theme, $color }) => resolveColor(theme, $color)};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  outline: none;
  padding: ${({ theme, $size }) => `0 ${resolveButtonSize(theme, $size).paddingX}px`};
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
