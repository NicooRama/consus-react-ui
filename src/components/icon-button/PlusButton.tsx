import PropTypes from 'prop-types';
import {faPlus} from '@fortawesome/free-solid-svg-icons'
import {CustomIconButtonProps, IconButton, IconButtonProps} from "./IconButton";

export const PlusButton = ({
                               children,
                               onClick,
                               className = "",
                               ...props
                           }: CustomIconButtonProps) => {
    return (<IconButton icon={faPlus} onClick={onClick} className={className} {...props}>{children}</IconButton>)
};

PlusButton.propTypes = {
    className: PropTypes.string,
};
