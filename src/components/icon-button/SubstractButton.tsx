import PropTypes from 'prop-types';
import {faMinus} from '@fortawesome/free-solid-svg-icons'
import {CustomIconButtonProps, IconButton, IconButtonProps} from "./IconButton";

export const SubstractButton = ({
                               children,
                               onClick,
                               className = "",
                               ...props
                           }: CustomIconButtonProps) => {
    return (<IconButton icon={faMinus} color={'error.normal'} onClick={onClick} className={className} {...props}>{children}</IconButton>)
};

SubstractButton.propTypes = {
    className: PropTypes.string,
};
