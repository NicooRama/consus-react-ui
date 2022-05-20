import styled from "@emotion/styled";
import {skeletonBorderAnimation} from "../skeleton.animations";
/** @jsxImportSource @emotion/react */

export interface SkeletonCardProps {
  theme?: any,
  height?: string
}

export const SkeletonCard = styled.div<SkeletonCardProps>`
  ${skeletonBorderAnimation};
  padding: ${({theme}: any) => theme.spacing.md}px;
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  border: 1px solid;
  box-shadow: 0 0 3px 0 ${({theme}: any) => theme.colors.boxShadow};
  height: ${({height = 'auto'}: any) => height}; 
`
