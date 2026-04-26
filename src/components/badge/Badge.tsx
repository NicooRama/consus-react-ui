import React from 'react'
import styled from 'styled-components'
import { ConsusTheme } from '../../styles/theme.interface'
import { Text } from '../text/Text'

export type BadgeVariant = 'primary' | 'success' | 'error' | 'warning' | 'info'

const variantToThemeKey: Record<BadgeVariant, keyof ConsusTheme['colors']> = {
    primary: 'primary',
    success: 'success',
    error: 'error',
    warning: 'warn',
    info: 'info',
}

const Container = styled.div<{ variant: BadgeVariant }>`
    display: flex;
    background-color: ${({ theme, variant }) => (theme.colors as any)[variantToThemeKey[variant]].lightest};
    border: 1px solid ${({ theme, variant }) => (theme.colors as any)[variantToThemeKey[variant]].light};
    border-radius: ${({ theme }) => theme.borderRadius}px;
    width: fit-content;
    padding: 4px 8px;
`

export interface BadgeProps {
    children: React.ReactNode
    variant?: BadgeVariant
    'data-testid'?: string
}

export const Badge = ({ children, variant = 'primary', ...props }: BadgeProps) => {
    const textColor = `${variantToThemeKey[variant]}.darken`
    return (
        <Container data-testid={'badge'} variant={variant} {...props}>
            <Text size={'xs'} weight={'semiBold'} color={textColor as any}>
                {children}
            </Text>
        </Container>
    )
}
