import styled from '@emotion/styled';
import React from 'react';
import {skeletonBackgroundAnimation} from "../skeleton.animations";
/** @jsxImportSource @emotion/react */

export interface SkeletonSquareProps {
  width?: string;
  height?: string;
}

export const SkeletonSquare = styled.div<SkeletonSquareProps>`
  ${skeletonBackgroundAnimation};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  width: ${({width = '100%'}: any) => width};
  height: ${({height = '100%'}: any) => height};
`
