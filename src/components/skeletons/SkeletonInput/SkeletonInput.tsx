import React from 'react';
import styled from "@emotion/styled";
import {skeletonBackgroundAnimation} from "../skeleton.animations";
import {SkeletonLabel} from "../SkeletonLabel/SkeletonLabel";

export const SkeletonInput = styled.div`
    width: 100%;
  ${skeletonBackgroundAnimation};
  border-radius: ${({theme}: any) => theme.borderRadius}px;
  height: 42px;
`

export const SkeletonInputWithLabel = (props: any) => (
    <div {...props}>
      <SkeletonLabel width={props.labelWidth || '100%'}/>
      <SkeletonInput />
    </div>
)
