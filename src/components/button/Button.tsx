import React, {ReactElement} from 'react';
import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxImportSource @emotion/react */

const styles = (theme: ConsusTheme) => {
    const {colors, font} = theme;
    const hoverOrActive = {backgroundColor: colors.strong};
    const focus = {boxShadow: `0 0 0 0.2rem ${colors.secondary}`};

    return {
        backgroundColor: colors.primary,
        color: colors.textButton,
        outline: "none",
        border: 0,
        borderRadius: theme.borderRadius,
        padding: '8px 12px',
        lineHeight: '24px',
        fontSize: font.size.sm,
        cursor: 'pointer',

        '&:hover': hoverOrActive,
        '&.active': hoverOrActive,
        '&:focus': focus,
        '&.focus': focus,
    }
};

export interface ButtonProps {
    onClick: () => void;
    children: ReactElement | string | boolean | ReactElement[];
    active?: boolean,
    className?: string,
}

export const Button = ({
                           onClick,
                           children,
                           active = false,
                           className = "",
                           ...props
                       }: ButtonProps) => {
    return (
        <button css={styles} className={`${className} ${active ? 'active': ''}`} onClick={onClick} {...props}>{children}</button>
    )
};

Button.propTypes = {
    active: PropTypes.bool,
    onClick: PropTypes.func.isRequired,
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
