import { ConsusTheme } from '../../styles/theme.interface'
import { Spacing } from '../../utils/types'
import { css } from 'styled-components'

export const inputStyles = (size: Spacing, theme: ConsusTheme) => css`
  width: -moz-available;
  width: -webkit-fill-available;
  padding: ${theme.spacing[size]}px;
  border: ${theme.border};
  border-color: ${(theme as any).input?.border ?? theme.colors.inputs.border};
  border-radius: ${(theme as any).input?.radius ?? (theme as any).inputs?.borderRadius ?? theme.borderRadius}px;
  background-color: ${(theme as any).input?.bg ?? 'white'};
  color: ${(theme as any).input?.textColor ?? theme.colors.text};

  &::placeholder {
    color: ${(theme as any).input?.placeholder ?? theme.colors.inputs.placeholder};
  }

  &:focus {
    outline: none;
    border-color: ${(theme as any).input?.borderFocus ?? theme.colors.inputs.border};
  }

  &.fix-firefox {
    width: -moz-available;
  }

  &:disabled {
    background-color: ${(theme as any).input?.disabled ?? theme.colors.disabled};
  }
`
