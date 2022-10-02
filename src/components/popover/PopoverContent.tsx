import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"

const styles = (theme: ConsusTheme) => ({
    border: `1px solid ${theme.colors.border}`,
    borderBottomRightRadius: theme.borderRadius,
    borderBottomLeftRadius: theme.borderRadius,
    borderTop: 0,
    padding: theme.spacing.sm,
    fontSize: theme.font.size.xxs,
    backgroundColor: 'white',
});

export const PopoverContent = ({
                                   children,
                                   ...props
                               }: PopoverContentProps) => {
    return (<div css={styles} {...props}>
        {children}
    </div>)
};

export interface PopoverContentProps {
    children: any,

    [props: string]: any;
}

PopoverContent.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
