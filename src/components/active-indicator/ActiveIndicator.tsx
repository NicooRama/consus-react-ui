import React from 'react';
import PropTypes from 'prop-types';
import {ConsusTheme} from "../../styles/theme.interface";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = (theme: ConsusTheme) => ({
    height: "auto",
    backgroundColor: "white",
    width: "4px",
    marginLeft: "4px",
    marginBottom: "4px",
    marginTop: "4px",
    borderRadius: "50px",
    '&.active': {
        backgroundColor: theme.colors.primary.normal,
    }
});

export const ActiveIndicator = ({active = false, className = "", ...props}) => {
    return (<div css={styles} className={`${active ? 'active' : ''} ${className}`}
                 data-testid={'active-indicator-test'} {...props}>
    </div>)
};

ActiveIndicator.propTypes = {
    className: PropTypes.string,
};
