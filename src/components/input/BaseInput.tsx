import { forwardRef, type ComponentPropsWithoutRef, type FocusEvent } from 'react'
import styled from 'styled-components'

import type { Spacing } from '../../utils/types'
import { inputStyles } from './input.styles'

export interface BaseInputProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'size' | 'onChange'> {
  /** Padding scale token. */
  size?: Spacing
  /** Render as `input` (default) or `textarea`. */
  tag?: 'input' | 'textarea'
  /** Select the field contents on focus. Defaults to true. */
  selectOnFocus?: boolean
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
  /** Convenience callback receiving only the new string value. */
  onTextChange?: (value: string) => void
}

const StyledInput = styled.input.withConfig({
  shouldForwardProp: (prop) => prop !== '$size',
})<{ $size: Spacing }>`
  ${({ theme, $size }) => inputStyles($size, theme)};
  resize: vertical;
`

export const BaseInput = forwardRef<HTMLInputElement, BaseInputProps>(function BaseInput(
  {
    className = '',
    onFocus,
    onChange,
    onTextChange,
    selectOnFocus = true,
    size = 'sm',
    tag = 'input',
    ...props
  },
  ref,
) {
  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    if (selectOnFocus) e.target.select()
    onFocus?.(e)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onTextChange) {
      onTextChange(e.target.value)
      return
    }
    onChange?.(e)
  }

  return (
    <StyledInput
      as={tag}
      ref={ref}
      onFocus={handleFocus}
      onChange={handleChange}
      className={className}
      rows={tag === 'textarea' ? 5 : undefined}
      $size={size}
      {...props}
    />
  )
})
