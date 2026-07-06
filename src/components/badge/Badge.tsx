import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import styled from 'styled-components'

import type { ThemeColorIndex } from '../../styles/theme.interface'
import { Text } from '../text/Text'

export type BadgeVariant = 'primary' | 'success' | 'error' | 'warning' | 'info'

/** Theme colour-scale keys the badge variants map onto. */
type ScaleKey = 'primary' | 'success' | 'error' | 'warn' | 'info'

const variantToThemeKey: Record<BadgeVariant, ScaleKey> = {
  primary: 'primary',
  success: 'success',
  error: 'error',
  warning: 'warn',
  info: 'info',
}

export interface BadgeProps extends ComponentPropsWithoutRef<'div'> {
  variant?: BadgeVariant
  children?: ReactNode
}

const Container = styled.div.withConfig({
  shouldForwardProp: (prop) => prop !== '$variant',
})<{ $variant: ScaleKey }>`
  display: flex;
  background-color: ${({ theme, $variant }) => theme.colors[$variant].lightest};
  border: 1px solid ${({ theme, $variant }) => theme.colors[$variant].light};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  width: fit-content;
  padding: 4px 8px;
`

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(function Badge(
  { children, variant = 'primary', ...props },
  ref,
) {
  const themeKey = variantToThemeKey[variant]
  const textColor: ThemeColorIndex = `${themeKey}.darken`
  return (
    <Container ref={ref} data-testid="badge" $variant={themeKey} {...props}>
      <Text size="xs" weight="semiBold" color={textColor}>
        {children}
      </Text>
    </Container>
  )
})
