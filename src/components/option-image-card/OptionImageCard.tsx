import React from 'react';

import styled, {css} from 'styled-components';
import {SelectableCard} from "../selectable-card/SelectableCard";
import {GridContainer} from '../CssComponents/GridContainer/GridContainer';
import {Text} from '../text/Text';
import {SmartImage} from '../smart-image/SmartImage';

const StyledGridContainer = styled(GridContainer)`
    place-items: center;
    grid-template-rows: 1fr auto;
    height: 100%;
`

const Name = styled(Text)<{withMargin: boolean}>`
    ${({withMargin}: any) =>
            withMargin &&
            css`
                margin-top: ${({theme}) => theme.spacing.sm}px;
            `}
`

export interface OptionImageCardProps {
    name: string;
    image?: string;
    minWidth?: number;
    active?: boolean;
    "data-testid"?: string;
    [props: string]: any;
}

export const OptionImageCard = ({
                                    name,
                                    image,
                                    active = false,
                                    minWidth = 100,
                                    ...props
                                }: OptionImageCardProps) => {
    return (<SelectableCard data-testid={"option-image-card"}
                            active={active}
                            minWidth={minWidth}
                            {...props}>
        <StyledGridContainer columns={1}>
            {
                image && <SmartImage src={image} alt={name}/>
            }
            <Name size={'xs'} align={'center'} withMargin={!image}>{name}</Name>
        </StyledGridContainer>
    </SelectableCard>)
};
