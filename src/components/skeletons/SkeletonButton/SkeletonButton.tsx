import styled from "@emotion/styled";
import {skeletonBackgroundAnimation} from "../skeleton.animations";
/** @jsxImportSource @emotion/react */

export interface SkeletonButtonProps {
  width?: string;
  height?: string;
}

export const SkeletonButton = styled.div<SkeletonButtonProps>`
  width: ${({width = '100%'}) => width};
  ${skeletonBackgroundAnimation};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  height: ${({height = '40px'}) => height};
`
