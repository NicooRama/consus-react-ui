import styled from "@emotion/styled";
import {skeletonBackgroundAnimation} from "../skeleton.animations";

export interface SkeletonCircleImageProps {
  size: number
}

export const SkeletonCircleImage = styled.div<SkeletonCircleImageProps>`
  ${skeletonBackgroundAnimation};
  width: ${({size}: any) => size}px;
  height: ${({size}: any) => size}px;
  min-width: ${({size}: any) => size}px;
  min-height: ${({size}: any) => size}px;
  border-radius: ${({size}: any) => size*2}px;
`
