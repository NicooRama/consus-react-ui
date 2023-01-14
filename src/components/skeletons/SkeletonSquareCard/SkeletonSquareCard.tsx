import styled from "@emotion/styled";
import {SkeletonSquare} from "../SkeletonSquare/SkeletonSquare";
import {SkeletonCard} from "../SkeletonCard/SkeletonCard";
import { useTheme } from "@emotion/react";

/** @jsxImportSource @emotion/react */

const StyledSkeletonCard = styled(SkeletonCard)`
    padding: 0;
`

export interface SkeletonSquareCardProps {
    height: string;
    [props: string]: any;
}

export const SkeletonSquareCard = ({height, ...props}: SkeletonSquareCardProps) => {
    const theme = useTheme();

    return (<StyledSkeletonCard height={height} theme={theme} {...props}>
        <SkeletonSquare />
    </StyledSkeletonCard>)
};
