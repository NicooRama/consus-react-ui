/** @jsxImportSource @emotion/react */

import {ConsusTheme, ThemeColorIndex} from "../../styles/theme.interface";
import {css, useTheme} from "@emotion/react"
import {getIn} from "../../utils";
import styled from '@emotion/styled';

export type DividerOrientation = 'horizontal' | 'vertical';

const Container = styled.div<{ color: ThemeColorIndex, orientation: DividerOrientation, theme: ConsusTheme }>`
  ${({theme, orientation, color}) =>
          orientation === 'horizontal' ?
                  css`
                    border-bottom: 1px solid ${getIn(theme.colors, color)};
                    width: 100%;
                  ` :
                  css`
                    border-left: 1px solid ${getIn(theme.colors, color)};
                    height: auto;
                  `}
`

// borderBottom: `1px solid ${color ? getIn(theme.colors, color) : theme.colors.border}`,
//     width: '100%'

export interface DividerProps {
    color?: ThemeColorIndex,
    orientation?: DividerOrientation
    className?: string;

    [props: string]: any;
}

export const Divider = ({
                            className = "",
                            color = 'border',
                            orientation = 'horizontal',
                            ...props
                        }: DividerProps) => {
    const theme = useTheme();
    return (<Container theme={theme as ConsusTheme}
                       color={color}
                       orientation={orientation}
                       className={className}
                       {...props}>
    </Container>)
};

export const VerticalDivider = (props: DividerProps) => <Divider orientation={'vertical'} {...props}/>
export const HorizontalDivider = (props: DividerProps) => <Divider orientation={'horizontal'} {...props}/>
