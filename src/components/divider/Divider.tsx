import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme) => ({
    borderBottom: theme.border,
    width: '100%'
});

export const Divider = ({className = "", ...props}) => {
    return (<div css={styles} className={className} {...props}>
    </div>)
};

Divider.propTypes = {
    className: PropTypes.string,
};
