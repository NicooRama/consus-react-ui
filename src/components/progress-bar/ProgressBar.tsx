import styled from '@emotion/styled';
import React from 'react';
import { getIn } from '../../utils';
import {ThemeColorIndex} from "../../styles/theme.interface";

const Container = styled.div`
  height: 8px;
  background-color: ${({theme}: any) => theme.colors.gray.lightest};
  border-radius: 16px;
`

const Filler = styled.div<{ completed: number, color: ThemeColorIndex }>`
  height: 100%;
  width: ${({completed}: any) => completed}%;
  background-color: ${({theme, color}: any) => getIn(theme.colors, color)};
  border-radius: inherit;
  text-align: right;
`

export interface ProgressBarProps {
    completed: number;
    color: ThemeColorIndex;
    [props: string]: any;
}

export const ProgressBar = ({color, completed, ...props}: ProgressBarProps) => {
    return <Container {...props} theme={props.theme}>
        <Filler completed={completed <= 100 ? completed : 100} color={color} theme={props.theme}>
        </Filler>
    </Container>
}
