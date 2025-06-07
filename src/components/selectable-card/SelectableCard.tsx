import React from 'react';


import styled, {css} from 'styled-components';
import {faCheckCircle} from "@fortawesome/free-solid-svg-icons";
import {Card} from '../card/Card';
import {Icon} from '../icon/Icon';
import {fontAwesomeToIcon} from '../icon/icon.utils';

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

const CheckIcon = styled(Icon)<{active: boolean}>`
    position: absolute;
    top: 4px;
    right: 4px;
    
    opacity: 0;
    transform: scale(0.8);
    transition: all 0.3s ease;

    ${({active}: any) => active && css`
        opacity: 1;
        transform: scale(1);
    `}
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
        <CheckIcon active={active} icon={fontAwesomeToIcon(faCheckCircle)} color={'primary.normal'}/>
        {children}
    </StyledCard>)
};
