import styled from '@emotion/styled';
import {ConsusTheme} from "../../../styles/theme.interface";
import {SkeletonButton} from "../SkeletonButton/SkeletonButton";

/** @jsxImportSource @emotion/react */

const Container = styled.div`
  display: flex;
  gap: ${({theme}: { theme: ConsusTheme }) => theme.spacing.xs}px;
  flex-wrap: wrap;

`

export interface SkeletonButtonListProps {
    quantity: number,
    className?: string,
    width?: string,
    height?: string,
    [props: string]: any;
}

export const SkeletonButtonList = ({
                                       quantity,
                                       width = '100%',
                                       height='40px',
                                       className = "",
                                       ...props}: SkeletonButtonListProps) => {
    // @ts-ignore
    return (<Container className={className} {...props}>
        {
            Array.from(Array(quantity).keys()).map((index: number) => <SkeletonButton key={`skeletonButtonList-${index}`} width={width} height={height} />)
        }
    </Container>)
};
