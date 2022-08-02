import PropTypes from 'prop-types';
import {faEdit} from "@fortawesome/free-solid-svg-icons";
import {CustomIconButtonProps, IconButton, IconButtonProps} from "./IconButton";

export const EditButton = ({
                               children,
                               onClick,
                               className = "",
                               ...props
                           }: CustomIconButtonProps) => {
    return (<IconButton icon={faEdit} color={'warn.normal'} onClick={onClick} className={className} {...props}>{children}</IconButton>)
};

EditButton.propTypes = {
    className: PropTypes.string,
};
