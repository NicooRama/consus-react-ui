import styled from "@emotion/styled";
import {SkeletonText} from "../SkeletonText/SkeletonText";

export const SkeletonLabel = styled(SkeletonText as any)`
  width: 150px;
  margin-bottom: ${({theme}: any) => theme.spacing.xxs}px;
`
