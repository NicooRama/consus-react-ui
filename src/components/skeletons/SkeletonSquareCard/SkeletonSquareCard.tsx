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
}

export const SkeletonSquareCard = ({height}: SkeletonSquareCardProps) => {
    const theme = useTheme();

    return (<StyledSkeletonCard height={height} theme={theme}>
        <SkeletonSquare />
    </StyledSkeletonCard>)
};
