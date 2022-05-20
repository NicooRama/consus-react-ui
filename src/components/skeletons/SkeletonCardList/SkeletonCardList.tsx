/** @jsxImportSource @emotion/react */

import styled from "@emotion/styled";
import {range} from '@consus/js-utils';
import {SkeletonSquareCard} from "../SkeletonSquareCard/SkeletonSquareCard";

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
`

export interface SkeletonCardListProps {
    quantity: number;
    cardHeight: string;
    [props: string]: any;
}

export const SkeletonCardList = ({quantity, cardHeight, ...props}: SkeletonCardListProps) => {
    return (<Container {...props}>
        {
            range( quantity, () => <SkeletonSquareCard height={cardHeight} />)
        }
    </Container>)
};
