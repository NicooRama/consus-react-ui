/** @jsxImportSource @emotion/react */
import { css, useTheme } from '@emotion/react';
import styled from '@emotion/styled';
import {SpacingType} from "../../../types";

const styles = (theme: any, spacing: SpacingType) => css`
  margin: 0;
  padding: 0 0 0 24px;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing[spacing]}px;
`

type StyleProps = {
    spacing: SpacingType
}

const UnorderedList = styled.ul<StyleProps>`
  ${({theme, spacing}: any) => styles(theme, spacing)}
`

const OrderedList = styled.ol<StyleProps>`
  ${({theme, spacing}: any) => styles(theme, spacing)}
`

export interface ListItemsProps {
    children: any;
    spacing?: SpacingType;
    tag?: 'ol' | 'ul'
}

export const ListItems = ({children, tag = 'ul', spacing = 'xxs', ...props}: ListItemsProps) => {
    const theme = useTheme();
    const innerProps = {
        spacing,
        theme,
        ...props
    }
    if(tag === 'ul') {
        return <UnorderedList {...innerProps} >{children}</UnorderedList>
    }
    return <OrderedList {...innerProps}>{children}</OrderedList>
};
