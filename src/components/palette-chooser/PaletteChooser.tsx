/** @jsxImportSource @emotion/react */

import styled from "@emotion/styled";
import {Text} from '../text/Text';

const ColorSquare = styled.div`
  width: 50px;
  height: 50px;
  background-color: ${({color}) => color};
  border-radius: 4px;
  box-shadow: inset 0px 1px 3px #8080806e;;
`

const Container = styled.div`
  display: flex;
  gap: 16px;
`

const ColorSquareContainer = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`

export interface PaletteChooserProps {
    color900: string;
    color800: string;
    color700: string;
    color600: string;
    color500: string;
    color400: string;
    color300: string;
    color200: string;
    color100: string;
}

export const PaletteChooser = (props: PaletteChooserProps) => {
    const keys = ['color900',
        'color800',
        'color700',
        'color600',
        'color500',
        'color400',
        'color300',
        'color200',
        'color100',
    ];
    return (<Container>
        {
            keys.map((key) => (
                <ColorSquareContainer>
                    {/** @ts-ignore **/}
                    <ColorSquare color={props[key]}/>
                    <Text size={'sm'}>{key.substring(key.length - 3)}</Text>
                </ColorSquareContainer>
           ))
        }
    </Container>)
};
