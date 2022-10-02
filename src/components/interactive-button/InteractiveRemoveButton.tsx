import PropTypes from 'prop-types';
import {InteractiveButton} from "./InteractiveButton";
import {faTimesCircle} from "@fortawesome/free-regular-svg-icons";

export interface InteractiveRemoveButtonProps {
    onClick: () => void,
    className?: string,
    [props: string]: any;
}

export const InteractiveRemoveButton = ({
                                            onClick,
                                            className = "",
                                            ...props}: InteractiveRemoveButtonProps) => {
    return (<InteractiveButton color={'error.normal'} icon={faTimesCircle} className={className} onClick={onClick} {...props}/>)
};

InteractiveRemoveButton.propTypes = {
    onClick: PropTypes.func.isRequired,
    className: PropTypes.string,
};
