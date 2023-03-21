/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {NotFound, NotFoundProps} from "./NotFound";
import {Card} from "../card/Card";
import { useTheme } from '@emotion/react';

const StyledCard = styled(Card)`
  & > div {
    height: calc(400px - ${({theme}: any) => theme.spacing.md * 2}px);
  }
`

export const NotFoundCard = ({className, message, ...props}: NotFoundProps) => {
    const theme = useTheme();

    return (<StyledCard className={className} theme={theme}>
        <NotFound message={message} {...props} />
    </StyledCard>)
};
