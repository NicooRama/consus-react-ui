/** @jsxImportSource @emotion/react */
import {css, useTheme} from "@emotion/react";
import styled from "@emotion/styled";
import {ThemeColorIndex} from "../../styles/theme.interface";
import {getIn} from "../../utils";
import {Text} from '../text/Text';

const Container = styled.div<{ color: ThemeColorIndex, border: ThemeColorIndex, textColor?: ThemeColorIndex, variant?: BadgeVariant }>`
  width: fit-content;
  padding: ${({theme}: any) => `${theme.spacing.xxs}px ${theme.spacing.xs}px`};
  border-radius: 12px;
  background-color: ${({theme, color}: any) => getIn(theme.colors, color)};
  border: 1px solid ${({theme, border}: any) => getIn(theme.colors, border)};
  display: flex;
  align-items: center;

  p {
    color: ${({theme, textColor}: any) => textColor ? getIn(theme.colors, textColor) : 'white'};
  }

  ${({variant, theme}: any) =>
          variant && variant !== 'custom' &&
          css`
            background-color: ${getIn(theme.colors, `${variant}.light`)};
            border: 1px solid ${getIn(theme.colors, `${variant}.darkest`)};
            p {
              color: ${getIn(theme.colors, `${variant}.darkest`)};
            }
          `}
`

export type BadgeVariant = 'custom' | 'success' | 'error' | 'warn' | 'info'

export interface BadgeProps {
    children: any;
    onClick?: (event?: any) => void;
    color?: ThemeColorIndex;
    border?: ThemeColorIndex;
    textColor?: ThemeColorIndex;
    className?: string;
    variant?: BadgeVariant;
    [props: string]: any;
}

export const Badge = ({
                          variant = 'custom',
                          children,
                          onClick = () => {
                          },
                          color = 'primary.normal',
                          border = color,
                          textColor,
                          className = "",
                          ...props
                      }: BadgeProps) => {
    const theme = useTheme();
    // @ts-ignore
    return (
        <Container theme={theme}
                   variant={variant}
                   role={'button'}
                   color={color}
                   border={border}
                   textColor={textColor}
                   onClick={onClick}
                   className={className}>
            <Text {...props} size={'xxs'}>
                {children}
            </Text>
        </Container>)
};

