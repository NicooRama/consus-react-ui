import styled from "@emotion/styled";
import {skeletonBackgroundAnimation} from "../skeleton.animations";

export const SkeletonPagination = styled.div`
  ${skeletonBackgroundAnimation};
  width: 350px;
  height: 30px;
`
