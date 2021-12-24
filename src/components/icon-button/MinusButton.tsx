import PropTypes from 'prop-types';
import {faMinus} from '@fortawesome/free-solid-svg-icons'
import {CustomIconButtonProps, IconButton, IconButtonProps} from "./IconButton";

export const MinusButton = ({
                               children,
                               onClick,
                               className = "",
                               ...props
                           }: CustomIconButtonProps) => {
    return (<IconButton icon={faMinus} onClick={onClick} className={className} {...props}>{children}</IconButton>)
};

MinusButton.propTypes = {
    className: PropTypes.string,
};
