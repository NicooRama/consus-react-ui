import React, {ReactElement} from 'react';
import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme): any => {
    const boxShadow = `0px 0px 3px 0px ${theme.colors.boxShadow}`;

    return {
        WebkitBoxShadow: boxShadow,
        MozBoxShadow: boxShadow,
        boxShadow,
        position: "relative",
        display: "inline-block",
        border: theme.border,
        borderRadius: theme.borderRadius,
        padding: theme.spacing.md,
    }
};

export interface CardProps {
    children: ReactElement | ReactElement[] | string,
    className?: string,
    [props: string]: any
}

//TODO: ¿Agregar title?
export const Card = ({children, className = "", ...props}: CardProps) => {
    return (<div css={styles} className={className}
                 data-testid={'card'} {...props}>
        {children}
    </div>)
};

Card.propTypes = {
    className: PropTypes.string,
};
