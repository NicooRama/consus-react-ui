import React from 'react';
import PropTypes from 'prop-types';
import {ButtonProps} from "../button/Button";

/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
const styles = () => ({
    padding: 0,
    border: 'none',
    backgroundColor: 'transparent',
    outline: 'none',
    cursor: 'pointer',

    '&.inherit': {
        width: '100%',
        textAlign: 'inherit',
    }
});

export interface ButtonWrapperProps extends ButtonProps{
    inherit?: boolean;
}

export const ButtonWrapper = ({
                                  children,
                                  onClick,
                                  className = "",
                                  inherit = false,
    buttonRef,
                                  ...props
                              }: ButtonWrapperProps) => {
    return (<button css={styles as any}
                    onClick={onClick}
                    className={`${className} ${inherit ? 'inherit': ''}`}
                    ref={buttonRef}
                    type={'button'}
                    {...props}>
        {children}
    </button>)
};

ButtonWrapper.propTypes = {
    children: PropTypes.node.isRequired,
    onClick: PropTypes.func.isRequired,
    inherit: PropTypes.bool,
    className: PropTypes.string,
};
