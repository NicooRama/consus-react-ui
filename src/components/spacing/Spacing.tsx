import {ConsusTheme} from "../../styles/theme.interface";
import {SpacingType} from "../../types";
/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';

export interface SpacingProps {
    size?: SpacingType,
}

const styles = (size: SpacingType) => (theme: ConsusTheme) => ({
    marginBottom: theme.spacing[size],
})

export const Spacing = ({size = 'sm'}: SpacingProps) => (
    <div css={styles(size)}></div>
)
