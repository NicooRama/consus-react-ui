import { css } from 'styled-components'

import type { ConsusTheme } from '../../styles/theme.interface'
import type { Spacing } from '../../utils/types'

/** Base field chrome, sized from a spacing token. Honours optional `theme.input` overrides. */
export const inputStyles = (size: Spacing, theme: ConsusTheme) => css`
  width: -moz-available;
  width: -webkit-fill-available;
  padding: ${theme.spacing[size]}px;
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
