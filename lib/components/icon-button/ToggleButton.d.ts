import PropTypes from 'prop-types';
export interface ToggleButtonProps {
    enabled: boolean;
    enabledIcon: any;
    disabledIcon: any;
    onClick: () => void;
    className?: string;
    children?: any;
    [props: string]: any;
}
export declare const ToggleButton: {
    ({ enabled, enabledIcon, disabledIcon, onClick, className, children, ...props }: ToggleButtonProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        enabled: PropTypes.Validator<boolean>;
        enabledIcon: PropTypes.Requireable<string | object>;
        disabledIcon: PropTypes.Requireable<string | object>;
        onClick: PropTypes.Validator<(...args: any[]) => any>;
        className: PropTypes.Requireable<string>;
        children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
    };
};
