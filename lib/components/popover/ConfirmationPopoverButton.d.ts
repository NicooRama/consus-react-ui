import PropTypes from 'prop-types';
export interface ConfirmationPopoverButtonProps {
    header?: string;
    message: string;
    onAccept: () => void | Promise<void>;
    onCancel?: () => void | Promise<void>;
    positions?: string[];
    initialIsOpen?: boolean;
    children?: ({ onClick }: {
        onClick: () => void;
    }) => any;
    className?: string;
    [props: string]: any;
}
export declare const ConfirmationPopoverButton: {
    ({ header, message, initialIsOpen, className, onAccept, onCancel, positions, children, ...props }: ConfirmationPopoverButtonProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        onAccept: PropTypes.Validator<(...args: any[]) => any>;
        onCancel: PropTypes.Requireable<(...args: any[]) => any>;
        message: PropTypes.Validator<string>;
        header: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        initialOpen: PropTypes.Requireable<boolean>;
    };
};
