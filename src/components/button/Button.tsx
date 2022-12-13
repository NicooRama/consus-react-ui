import React, {ReactElement} from 'react';
import PropTypes from 'prop-types';
import {ThemeColorIndex} from "../../styles/theme.interface";
import {adjustHue, lighten} from "polished";

/** @jsxImportSource @emotion/react */
import styled from '@emotion/styled';

import {mobileMediaQuery} from "../../styles/common";
import {css, useTheme} from '@emotion/react';
import {getIn} from "../../utils";

const commonCss = (theme: any, color: any, tag: string) => css`
  display: block;
  width: ${tag === 'button' ? 'auto' : 'fit-content'};
  user-select: none;
  line-height: ${theme.spacing.sm * 2}px;
  font-size: ${theme.font.size.sm}px;
  font-weight: ${theme.font.weight.semiBold};
  border: 2px solid ${getIn(theme.colors, color)};
  border-radius: ${theme.borderRadius}px;
  outline: none;
  padding: ${theme.spacing.xs}px ${theme.spacing.sm}px;

  cursor: pointer;

  
  ${mobileMediaQuery} {
    width: 100%;
    justify-content: center;
  }

  &:disabled {
    opacity: 0.5;
    pointer-events: none;
  }
`

const PrimaryButton = (tag: any) => styled(tag)`
  ${({theme, color}: any) => commonCss(theme, color, tag)};

  background-color: ${({theme, color}: any) => getIn(theme.colors, color)};
  color: ${({theme}: any) => theme.colors.textButton};

  &:hover, &.active {
    transition-duration: 0.2s;
    background-color: ${({theme, color}: any) => adjustHue(347, getIn(theme.colors, color))};
    border-color: ${({theme, color}: any) => adjustHue(347, getIn(theme.colors, color))};
  }

  &:focus, &.focus {
    transition-duration: 0.2s;
    box-shadow: ${({theme, color}: any) => `0 0 0 0.2rem ${lighten(0.2, getIn(theme.colors, color))}`};
  }
`

const SecondaryButton = (tag: any) => styled(tag)`
  ${({theme, color}: any) => commonCss(theme, color, tag)};
  background: transparent;
  color: ${({theme, color}: any) => getIn(theme.colors, color)};
  // Substract 1 for the border width
  padding-top: ${({theme}: any) => theme.spacing.xs - 1}px;
  padding-bottom: ${({theme}: any) => theme.spacing.xs - 1}px;

  &:hover, &.active {
    transition-duration: 0.2s;
    background-color: ${({theme, color}: any) => adjustHue(347, getIn(theme.colors, color))};
    border-color: ${({theme, color}: any) => adjustHue(347, getIn(theme.colors, color))};
    color: ${({theme}: any) => theme.colors.textButton};
  }

  &:focus, &.focus {
    transition-duration: 0.2s;
    box-shadow: ${({theme, color}: any) => `0 0 0 0.2rem ${lighten(0.2, getIn(theme.colors, color))}`};
  }
`

const TertiaryButton = (tag: any) => styled(tag)`
  ${({theme, color}: any) => commonCss(theme, color, tag)};
  background: transparent;
  border-color: transparent;
  color: ${({theme, color}: any) => getIn(theme.colors, color)};

  &:hover, &.active {
    transition-duration: 0.2s;
    text-decoration: underline;
  }
;

  &:focus, &.focus {
    transition-duration: 0.2s;
    box-shadow: ${({theme, color}: any) => `0 0 0 0.2rem ${lighten(0.2, getIn(theme.colors, color))}`};
  }

`

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

export interface ButtonProps {
    onClick: (e?: any) => void;
    children: ReactElement | string | boolean | ReactElement[];
    active?: boolean,
    className?: string,
    color?: ThemeColorIndex,
    disabled?: boolean,
    variant?: ButtonVariant
    tag?: 'button' | 'span' | any
    [props: string]: any,
}

const buildComponent = (variant: ButtonVariant, tag: string) => {
    if (variant === 'primary') {
        return PrimaryButton(tag)
    }
    ;
    if (variant === 'secondary') {
        return SecondaryButton(tag)
    }
    ;
    return TertiaryButton(tag)
}

export const Button = ({
                           tag = 'button',
                           onClick,
                           children,
                           active = false,
                           className = "",
                           color = 'primary.normal',
                           disabled = false,
                           variant = 'primary',
                           ...props
                       }: ButtonProps) => {
    const theme = useTheme();

    const handleClick = !disabled ? onClick : () => {
    };

    const Component = buildComponent(variant, tag);

    return (
        // @ts-ignore
        <Component color={color}
                   className={`${className} ${active ? 'active' : ''} ${variant}`}
                   disabled={disabled}
                   onClick={handleClick}
                   theme={theme}
                   type={'button'}
                   {...props}>{children}</Component>
    )
};
