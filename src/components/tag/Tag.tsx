import {ConsusTheme, ThemeColorIndex} from "../../styles/theme.interface";
import {ReactElement} from "react";
import { lighten, darken } from "polished";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import { getIn } from "../../utils";
const styles = (color: ThemeColorIndex = 'primary.normal') => (theme: ConsusTheme) => ({
    backgroundColor: getIn(theme.colors, color),
    color: 'white',
    borderRadius: 4,
    fontSize: 14,
    padding: `${theme.spacing.xs}px ${theme.spacing.xs}px`,
    border: 0,

    '&:focus': {
        outline: 'none',
        boxShadow: `0 0 0 0.15rem ${lighten(0.2, getIn(theme.colors, color))}`,
    },

    '&:last-of-type': {
        marginRight: 0
    },

    '&.clickeable': {
        transitionDuration: '0.2s',
        cursor: 'pointer',

        '&:hover': {
            backgroundColor: darken(0.1, getIn(theme.colors, color)),
        }
    },

    '&.active': {
        backgroundColor: darken(0.1, getIn(theme.colors, color)),
    }
});

export interface TagProps {
    children: ReactElement | string;
    color?: ThemeColorIndex;
    className?: string;
    active?: boolean;
    onClick?: (value: any) => void;
    [props: string]: any;
}

export const Tag = ({
                        color = 'tag',
                        children,
                        className = "",
                        active = false,
                        onClick,
                        ...props
                    }: TagProps) => {
    className = `tag ${className} ${!!onClick ? 'clickeable' : ' '} ${active ? 'active' : ''}`;
    const handleClick = !!onClick ? onClick : () => {};
    return <button type={'button'}
                   css={styles(color)}
                   className={className}
                   onClick={handleClick} {...props}>
        {children}
    </button>
};
