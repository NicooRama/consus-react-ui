/** @jsxImportSource @emotion/react */
import {NotFound, NotFoundProps} from "./NotFound";
import styled from '@emotion/styled';
import {Container} from "../container/Container";
import {mobileMediaQuery} from "../../styles/common";
import { useTheme } from "@emotion/react";

const StyledContainer = styled(Container)`
  margin-top: ${({theme}: any) => theme.spacing.xlg * 4}px;

  ${mobileMediaQuery} {
    margin-top: 0;
  }
  
  p {
    margin-bottom: ${({theme}: any) => theme.spacing.lg}px;
  }
`

export const NotFoundPage = (props: NotFoundProps) => {
    const theme = useTheme();

    return (<StyledContainer theme={theme}>
        <NotFound {...props} />
    </StyledContainer>)
};
