import { css } from 'styled-components'

import type { ConsusTheme, FieldControlSize, FieldSizeTokens } from '../../styles/theme.interface'
import type { Spacing } from '../../utils/types'

/**
 * Resolve the padding + font tokens for a field control at a given size.
 *
 * Reads the dedicated `theme.input.sizes` tokens (decoupled from `spacing`) and
 * falls back to a `spacing`-derived shape only when a theme omits them, so an
 * incomplete consumer theme still renders sensibly.
 */
export const resolveFieldSize = (theme: ConsusTheme, size: Spacing): FieldSizeTokens => {
  const tokens = theme.input?.sizes?.[size as FieldControlSize]
  if (tokens) return tokens
  const pad = theme.spacing[size] ?? theme.spacing.md
  return { paddingY: pad, paddingX: pad, fontSize: theme.font.size.sm }
}

/** Base field chrome, sized from the dedicated `theme.input` tokens. Honours optional `theme.input` overrides. */
export const inputStyles = (size: Spacing, theme: ConsusTheme) => {
  const { paddingY, paddingX, fontSize } = resolveFieldSize(theme, size)

  return css`
    width: -moz-available;
    width: -webkit-fill-available;
    padding: ${paddingY}px ${paddingX}px;
    font-size: ${fontSize}px;
    /* Fixed content line box keeps the outer height deterministic and matched to a same-size Button. */
    line-height: ${theme.fieldContentHeight}px;
    border: ${theme.border};
    border-color: ${theme.input?.border ?? theme.colors.inputs.border};
    border-radius: ${theme.input?.radius ?? theme.inputs.borderRadius ?? theme.borderRadius}px;
    background-color: ${theme.input?.bg ?? theme.colors.gray.white};
    color: ${theme.input?.textColor ?? theme.colors.text};

    &::placeholder {
      color: ${theme.input?.placeholder ?? theme.colors.inputs.placeholder};
    }

    &:focus {
      outline: none;
      border-color: ${theme.input?.borderFocus ?? theme.colors.primary.normal};
    }

    &.fix-firefox {
      width: -moz-available;
    }

    &:disabled {
      background-color: ${theme.input?.disabled ?? theme.colors.disabled};
    }
  `
}
