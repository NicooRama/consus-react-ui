import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme) => ({
    border: `1px solid ${theme.colors.border}`,
    borderBottomRightRadius: theme.borderRadius,
    borderBottomLeftRadius: theme.borderRadius,
    padding: theme.spacing.xs,
    fontSize: theme.font.size.xxs,
    backgroundColor: 'white',
});

export interface PopoverContentProps {
    children: any,
}

export const PopoverContent = ({
                                   children,
                               }: PopoverContentProps) => {
    return (<div css={styles}>
        {children}
    </div>)
};

PopoverContent.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
