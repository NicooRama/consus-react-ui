import styled from '@emotion/styled';
import {ConsusTheme} from "../../../styles/theme.interface";
import {SkeletonButton} from "../SkeletonButton/SkeletonButton";
import {range} from '@consus/js-utils';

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

export const SkeletonButtonList = ({quantity, width = '100%', height='40px', className = "", ...props}: SkeletonButtonListProps) => {
    // @ts-ignore
    return (<Container className={className} {...props}>
        {
            // @ts-ignore
            range( quantity, () => <SkeletonButton width={width} height={height} />)
        }
    </Container>)
};
