import React, {CSSProperties} from 'react';
import PropTypes from 'prop-types';

export interface ButtonProps {
    label: string,
    backgroundColor?: string,
    onClick?: () => void,
}

export const Button = ({ label, backgroundColor, onClick }: ButtonProps) => {
    return (
        <button onClick={onClick}
                style={(backgroundColor && { backgroundColor }) as CSSProperties | undefined}>
            {label}
        </button>
    );
}

Button.propTypes = {
    backgroundColor: PropTypes.string,
    label: PropTypes.string.isRequired,
    onClick: PropTypes.func,
};

Button.defaultProps = {
    backgroundColor: null,
    onClick: undefined,
};
