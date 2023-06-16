import styled from "styled-components";
import {skeletonBackgroundAnimation} from "../skeleton.animations";
import {toDimension} from "../skeleton.utils.ts";

export interface SkeletonButtonProps {
  width?: string;
  height?: string;
}

export const SkeletonButton = styled.div<SkeletonButtonProps>`
  width: ${({width = '100%'}) => toDimension(width)};
  ${skeletonBackgroundAnimation};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  height: ${({height = '40px'}) => toDimension(height)};
`
