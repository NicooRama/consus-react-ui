import PropTypes from 'prop-types';
import {IconButton} from "./IconButton";

export interface ToggleButtonProps {
    enabled: boolean,
    enabledIcon: any,
    disabledIcon: any,
    onClick: () => void,
    className?: string,
    children?: any,
    [props: string]: any;
}

export const ToggleButton = ({
                                 enabled,
                                 enabledIcon,
                                 disabledIcon,
                                 onClick,
                                 className = "",
                                 children,
                                 ...props
                             }: ToggleButtonProps) => {
    return (<IconButton icon={enabled ? enabledIcon : disabledIcon}
                        onClick={onClick}
                        className={className}
                        {...props}>{children}</IconButton>)
};

ToggleButton.propTypes = {
    enabled: PropTypes.bool.isRequired,
    enabledIcon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    disabledIcon: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
    onClick: PropTypes.func.isRequired,
    className: PropTypes.string,
    children: PropTypes.node,
};
