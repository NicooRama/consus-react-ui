import styled from "styled-components";
import {skeletonBackgroundAnimation} from "../skeleton.animations";
import {FontSize} from "../../../styles/theme.interface";
import {toDimension} from "../skeleton.utils.ts";

export interface SkeletonTextProps {
  width?: string;
  size?: FontSize;
}

export const SkeletonText = styled.div<SkeletonTextProps>`
  ${skeletonBackgroundAnimation};
  width: ${({width = '100%'}: any) => toDimension(width)};
  height: ${({theme, size = 'sm'}: any) => theme.font.size[size] + 3}px;
  border-radius: ${({theme}: any) => theme.borderRadius}px;
`
