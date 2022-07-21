import PropTypes from 'prop-types';
export interface RadioButtonProps {
    children?: any;
    checked?: boolean;
    onCheck: () => void;
    className?: string;
    [props: string]: any;
}
export declare const RadioButton: {
    ({ children, checked, onCheck, className, ...props }: RadioButtonProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        children: PropTypes.Requireable<PropTypes.ReactNodeLike>;
        checked: PropTypes.Validator<boolean>;
        onCheck: PropTypes.Validator<(...args: any[]) => any>;
        className: PropTypes.Requireable<string>;
    };
};
