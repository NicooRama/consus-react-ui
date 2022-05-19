import {ConsusTheme} from "../../styles/theme.interface";
import {SpacingType} from "../../types";
/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';

export interface SpacingProps {
    theme: ConsusTheme,
    spacing?: SpacingType,
}

export const Spacing = styled.div<SpacingProps>`
  margin-bottom: ${({theme, spacing = 'sm'}: SpacingProps) => theme.spacing[spacing]}px;
`


// import {ConsusTheme} from "../../styles/theme.interface";
// import {SpacingType} from "../../types";
// /** @jsxImportSource @emotion/react */
//
// export interface SpacingProps {
//     size?: SpacingType,
// }
//
// const styles = (size: SpacingType) => (theme: ConsusTheme) => ({
//     marginBottom: theme.spacing[size],
// })
//
// export const Spacing = ({size = 'sm'}: SpacingProps) => (
//     // @ts-ignore
//     <div css={styles(size)}></div>
// )
