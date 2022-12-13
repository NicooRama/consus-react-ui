/** @jsxImportSource @emotion/react */
import { useTheme } from '@emotion/react';
import styled from '@emotion/styled';
import { mobileMediaQuery } from '../../../styles/common';
import { SkeletonButton } from '../SkeletonButton/SkeletonButton';

const Container = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;

  ${mobileMediaQuery} {
    div {
      width: 100%;
    }
  }
`

export interface SkeletonRadioButtonGroupProps {
    buttonWidth?: string;
    quantity?: number;
}

export const SkeletonRadioButtonGroup = ({
                                             buttonWidth = '125px',
                                             quantity = 5,
                                         }: SkeletonRadioButtonGroupProps) => {
    const theme = useTheme();

    return (<Container theme={theme}>
        {
            Array.from(Array(quantity).keys()).map((index: number) => <SkeletonButton width={buttonWidth}
                                                                                      key={`button${index}`}/>)
        }
    </Container>)
};
