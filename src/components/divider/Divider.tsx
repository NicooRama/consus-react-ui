import PropTypes from 'prop-types';
import {ConsusTheme, ThemeColorIndex} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {getIn} from "../../utils";

const styles = (color?: ThemeColorIndex) => (theme: ConsusTheme) => ({
    borderBottom: `1px solid ${color ? getIn(theme.colors, color) : theme.colors.border}`,
    width: '100%'
});

export interface DividerProps {
    color?: ThemeColorIndex,
    className?: string;

    [props: string]: any;
}

export const Divider = ({className = "", color, ...props}: DividerProps) => {
    return (<div css={styles(color)} className={className} {...props}>
    </div>)
};
