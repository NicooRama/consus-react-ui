import {SpacingType} from "../../types";
/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';

export interface SpacingProps {
    spacing?: SpacingType,
}

export const Spacing = styled.div<SpacingProps>`
  margin-bottom: ${({theme, spacing = 'sm'}: SpacingProps & {theme: any}) => theme.spacing[spacing]}px;
`
