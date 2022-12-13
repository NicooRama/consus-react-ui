import styled from "@emotion/styled";
import {SkeletonText} from "../SkeletonText/SkeletonText";

export const SkeletonLabel = styled(SkeletonText as any)<{width: string}>`
  width: ${({width}) => width};
  margin-bottom: ${({theme}: any) => theme.spacing.xxs}px;
`
