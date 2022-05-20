import styled from "@emotion/styled";
import {skeletonBackgroundAnimation} from "../skeleton.animations";
import {FontSize} from "../../../styles/theme.interface";

export interface SkeletonTextProps {
  width?: string;
  size?: FontSize;
}

export const SkeletonText = styled.div<SkeletonTextProps>`
  ${skeletonBackgroundAnimation};
  width: ${({width = '100%'}: any) => width};
  height: ${({theme, size = 'sm'}: any) => theme.font.size[size] + 3}px;
  border-radius: ${({theme}: any) => theme.borderRadius}px;
`
