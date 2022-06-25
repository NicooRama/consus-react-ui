import React, {MouseEventHandler, ReactElement} from 'react';
import PropTypes from 'prop-types';
import {ConsusTheme, ThemeColorIndex} from "../../styles/theme.interface";
import {lighten, darken, saturate, desaturate, adjustHue} from "polished";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {mobileMediaQuery} from "../../styles/common";
const styles = (color: ThemeColorIndex) => (theme: ConsusTheme) => {
    const {colors, font} = theme;
    const hoverOrActive = {backgroundColor: adjustHue(347, colors[color])};
    const focus = {boxShadow: `0 0 0 0.2rem ${lighten(0.2, colors[color])}`};

    return {
        backgroundColor: colors[color],
        color: colors.textButton,
        outline: "none",
        border: 0,
        borderRadius: theme.borderRadius,
        padding: `${theme.spacing.xs}px ${theme.spacing.sm}px`,
        lineHeight: `${theme.spacing.sm * 2}px`,
        fontSize: font.size.sm,
        cursor: 'pointer',

        '&:hover': hoverOrActive,
        '&:disabled': {
          opacity: 0.5,
            pointerEvents: 'none',
        },
        '&.active': hoverOrActive,
        '&:focus': focus,
        '&.focus': focus,

        [mobileMediaQuery]: {
            width: '100%'
        }
    };
};

export interface ButtonProps {
    onClick: (e?: any) => void;
    children: ReactElement | string | boolean | ReactElement[];
    active?: boolean,
    className?: string,
    color?: ThemeColorIndex,
    disabled?: boolean,
    [props: string]: any,
}

export const Button = ({
                           onClick,
                           children,
                           active = false,
                           className = "",
                           color = 'primary',
                           disabled = false,
                           ...props
                       }: ButtonProps) => {
    const handleClick = !disabled ? onClick : () => {};

    return (
        // @ts-ignore
        <button css={styles(color)}
                className={`${className} ${active ? 'active': ''}`}
                disabled={disabled}
                onClick={handleClick} {...props}>{children}</button>
    )
};

Button.propTypes = {
    active: PropTypes.bool,
    disabled: PropTypes.bool,
    onClick: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
