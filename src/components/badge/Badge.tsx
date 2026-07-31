import styled, {css} from "styled-components";

const Container = styled.div<{variant: BadgeVariant; size: BadgeSize}>`
    display: flex;
    padding: 6px 12px;
    border-radius: 56px;
    font-size: 14px;
    text-align: center;
    align-items: center;
    justify-content: center;
    text-transform: uppercase;
    background-color: ${({theme}) => theme.colors.primary.lightest};
    color: ${({theme}) => theme.colors.primary.dark};

    ${({size}: any) =>
            size === 'xs' &&
            css`
                padding: 4px 8px;
                font-size: 12px;
            `}

    ${({variant}: any) =>
            variant === 'information' &&
            css`
            background-color: ${({theme}) => theme.colors.info.lightest};
            color: ${({theme}) => theme.colors.info.dark};
            `}
    
    ${({variant}: any) =>
            variant === 'success' &&
            css`
                background-color: ${({theme}) => theme.colors.success.lightest};
                color: ${({theme}) => theme.colors.success.dark};
            `}
    
    ${({variant}: any) =>
            variant === 'pending' &&
            css`
                background-color: ${({theme}) => theme.colors.warn.lightest};
                color: ${({theme}) => theme.colors.warn.dark};
            `}
    
    ${({variant}: any) =>
            variant === 'warning' &&
            css`
                background-color: ${({theme}) => theme.colors.warn.lightest};
                color: ${({theme}) => theme.colors.warn.dark};
            `}
    
    ${({variant}: any) =>
            variant === 'error' &&
            css`
                background-color: ${({theme}) => theme.colors.error.lightest};
                color: ${({theme}) => theme.colors.error.dark};
            `}
`

export type BadgeVariant = 'default' | 'information' | 'pending' | 'success' | 'warning' | 'error';

export type BadgeSize = 'xs' | 'sm';

export interface BadgeProps {
    children: string;
    variant?: BadgeVariant;
    size?: BadgeSize;
}

export const Badge = ({children, variant = 'default', size = 'sm'}: BadgeProps) => {
    return (
        <Container variant={variant} size={size}>
            {children}
        </Container>
    )
}
