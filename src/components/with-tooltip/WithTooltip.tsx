import React from 'react';
import {Tooltip} from "react-tooltip";

import styled from 'styled-components';
import { toDimension } from '../skeletons/skeleton.utils';

const StyledTooltip = styled(Tooltip)<{maxWidth: number | string}>`
    z-index: 2;
    text-align: center;
    max-width: ${({maxWidth}) => toDimension(maxWidth)};
`;

export interface WithTooltipProps {
    tooltipId: string;
    content: string;
    children: any;
    maxWidth?: number | string;
}

export const WithTooltip = ({tooltipId, content, maxWidth = 250, children}:WithTooltipProps) => {
    const modifiedChildren = React.cloneElement(children, {
        ['data-tooltip-id']: tooltipId,
        ['data-tooltip-content']: content,
    });

    return (<>
        <StyledTooltip id={tooltipId} maxWidth={maxWidth}/>
        {modifiedChildren}
    </>)
};
