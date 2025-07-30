import React from 'react';

import styled, { css } from 'styled-components';
import { Card } from '../card/Card';
import { InteractiveCheckIcon } from './InteractiveCheckIcon/InteractiveCheckIcon';

const boxShadow = css`
    transition: box-shadow 0.3s ease;
    box-shadow: 0 0 8px 0px ${({theme}) => theme.colors.boxShadow};
`

const StyledCard = styled(Card)<{ active: boolean, minWidth: number }>`
    min-width: ${({minWidth}) => minWidth || 100}px;
    height: -webkit-fill-available;
    height: fill-available;
    padding: ${({theme}) => theme.spacing.xs}px;
    box-shadow: none;
    user-select: none;
    cursor: pointer;
    transition-duration: 0.3s;

    ${({theme, active}: any) =>
            active &&
            css`
                border-color: ${theme.colors.primary.dark};
                ${boxShadow};        
            `}

    &:hover {
        ${boxShadow}
    }
`

export interface SelectableCardProps {
    active: boolean;
    children: React.ReactNode;
    "data-testid"?: string;
    [props: string]: any;
}

export const SelectableCard = ({active, children, ...props}:SelectableCardProps) => {
    return (<StyledCard data-testid={"selectable-card"}
                        active={active}
        {...props}>
        <InteractiveCheckIcon active={active}/>
        {children}
    </StyledCard>)
};
