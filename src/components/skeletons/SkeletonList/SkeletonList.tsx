/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {SkeletonPagination} from '../SkeletonPagination/SkeletonPagination';
import {SkeletonCardList} from '../SkeletonCardList/SkeletonCardList';
import {SkeletonInput} from '../SkeletonInput/SkeletonInput';
import {useTheme} from '@emotion/react';

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-gap: ${({theme}: any) => theme.spacing.sm}px;
  overflow: auto;
  max-width: 100%;
`

export interface SkeletonListProps {
    cardQuantity?: number;
    cardWidth: string;
    showPagination?: boolean;
    showInput?: boolean;

    [props: string]: any;
}

export const SkeletonList = ({
                                 cardQuantity = 8,
                                 cardWidth,
                                 showPagination = true,
                                 showInput = false,
                                 ...props
                             }: SkeletonListProps) => {
    const theme = useTheme();

    return (<Container theme={theme} {...props}>
        {
            showInput && <SkeletonInput theme={theme}/>
        }
        <SkeletonCardList quantity={cardQuantity} cardHeight={cardWidth} theme={theme}/>
        {
            showPagination && <SkeletonPagination theme={theme}/>
        }
    </Container>)
};
