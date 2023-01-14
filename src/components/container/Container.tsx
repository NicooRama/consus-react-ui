import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme) => ({
    maxWidth: 1128,
    paddingLeft: theme.spacing.md,
    paddingRight: theme.spacing.md,
    margin: `${theme.spacing.md}px auto`,
});

export interface ContainerProps {
    children: any,
    className?: string,
    [props: string]: any;
}

export const Container = ({
                              children,
                              className = "",
    ...props
                          }: ContainerProps) => {
    return (<div css={styles} className={className} {...props}>
        {children}
    </div>)
};

Container.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string,
};
