import { type ReactNode } from 'react'
import styled, { css } from 'styled-components'

import type { ConsusTheme } from '../../../styles/theme.interface'
import type { Spacing } from '../../../utils/types'

const listStyles = (theme: ConsusTheme, spacing: Spacing) => css`
  margin: 0;
  padding: 0 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[spacing]}px;
`

const UnorderedList = styled.ul<{ $spacing: Spacing }>`
  ${({ theme, $spacing }) => listStyles(theme, $spacing)}
`

const OrderedList = styled.ol<{ $spacing: Spacing }>`
  ${({ theme, $spacing }) => listStyles(theme, $spacing)}
`

export interface ListItemsProps {
  children: ReactNode
  spacing?: Spacing
  tag?: 'ol' | 'ul'
}

export function ListItems({ children, tag = 'ul', spacing = 'xxs', ...props }: ListItemsProps) {
  if (tag === 'ul') {
    return (
      <UnorderedList $spacing={spacing} {...props}>
        {children}
      </UnorderedList>
    )
  }
  return (
    <OrderedList $spacing={spacing} {...props}>
      {children}
    </OrderedList>
  )
}
