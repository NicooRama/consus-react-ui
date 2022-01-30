import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";
import {ReactElement} from "react";
import { lighten, darken } from "polished";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme) => ({
    backgroundColor: theme.colors.primary,
    color: 'white',
    borderRadius: 4,
    fontSize: 14,
    padding: `${theme.spacing.xs}px ${theme.spacing.xs}px`,
    border: 0,

    '&:focus': {
        outline: 'none',
        boxShadow: `0 0 0 0.15rem ${lighten(0.2, theme.colors.primary)}`,
    },

    '&:last-of-type': {
        marginRight: 0
    },

    '&.clickeable': {
        transitionDuration: '0.2s',
        cursor: 'pointer',

        '&:hover': {
            backgroundColor: theme.colors.strong,
        }
    },

    '&.active': {
        backgroundColor: theme.colors.strong,
    }
});

export interface TagProps {
    children: ReactElement | string;
    className?: string;
    active?: boolean;
    onClick: (...params: any) => void;
    [props: string]: any;
}

export const Tag = ({
                        children,
                        className = "",
                        active = false,
                        onClick,
                        ...props
                    }: TagProps) => {
    className = `tag ${className} ${!!onClick ? 'clickeable' : ' '} ${active ? 'active' : ''}`;
    const handleClick = !!onClick ? onClick : () => {};
    return <button type={'button'}
                   css={styles}
                   className={className}
                   onClick={handleClick} {...props}>
        {children}
    </button>
};

Tag.propTypes = {
    className: PropTypes.string,
    children: PropTypes.any,
    active: PropTypes.bool,
    onClick: PropTypes.func,
};
