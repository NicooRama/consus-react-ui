/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';
import {NavigationButtonsContainer} from "./NavigationButtonsContainer";
import {SkeletonButton, SkeletonText} from "../skeletons";
import { useTheme } from '@emotion/react';

const StyledSkeletonText = styled(SkeletonText)`
  margin: 0 auto;
  width: 100px;
`

const ButtonNextSkeleton = styled(SkeletonButton)`
    margin-left: auto;
`

export const NavigationPanelSkeleton = () => {
    const theme = useTheme();
    return (<NavigationButtonsContainer theme={theme}>
        <SkeletonButton height={'44px'} width={'84px'} theme={theme}/>
        <StyledSkeletonText theme={theme} />
        <ButtonNextSkeleton height={'44px'} width={'94px'} theme={theme}/>
    </NavigationButtonsContainer>)
};
