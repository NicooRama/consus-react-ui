import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme) => ({
    borderTop: `1px solid ${theme.colors.border}`,
    borderLeft: `1px solid ${theme.colors.border}`,
    borderRight: `1px solid ${theme.colors.border}`,
    borderTopRightRadius: theme.borderRadius,
    borderTopLeftRadius: theme.borderRadius,
    padding: theme.spacing.xs,
    fontSize: theme.font.size.xxs,
    backgroundColor: theme.colors.primary,
});

export interface PopoverHeaderProps {
    children: any,
}

export const PopoverHeader = ({children}: PopoverHeaderProps) => {
    return (<div css={styles}>
        {children}
    </div>)
};

PopoverHeader.propTypes = {
    children: PropTypes.node.isRequired,
};
