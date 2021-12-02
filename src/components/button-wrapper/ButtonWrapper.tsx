import React from 'react';
import PropTypes from 'prop-types';
import {ButtonProps} from "../button/Button";
/** @jsxImportSource @emotion/react */

const styles = () => ({
    padding: 0,
    border: 'none',
    lineHeight: 0,
    backgroundColor: 'transparent',
    outline: 'none',
    cursor: 'pointer',
});

export const ButtonWrapper = ({
                                  children,
                                  onClick,
                                  className = "",
                                  ...props
                              }: ButtonProps) => {
    return (<button css={styles} onClick={onClick} className={className} {...props}>
        {children}
    </button>)
};

ButtonWrapper.propTypes = {
    children: PropTypes.node.isRequired,
    onClick: PropTypes.func.isRequired,
    className: PropTypes.string,
};
