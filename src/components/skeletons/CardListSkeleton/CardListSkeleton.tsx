/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {SkeletonPagination} from '../SkeletonPagination/SkeletonPagination';
import {SkeletonCard} from "../SkeletonCard/SkeletonCard";
import {useTheme} from '@emotion/react';

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
`

export interface CardListSkeletonProps {
    quantity?: number;
    cardHeight?: string;
    [props: string]: any;
}

export const CardListSkeleton = ({
                                     quantity = 7,
                                     cardHeight = '100px',
                                     ...props
                                 }: CardListSkeletonProps) => {
    const theme = useTheme();
    return (<Container theme={theme} {...props}>
        {
            Array.from(Array(quantity).keys()).map((index: number) => <SkeletonCard
                theme={theme}
                height={cardHeight}
                key={`card${index}`}/>)
        }
        <SkeletonPagination/>
    </Container>)
};
