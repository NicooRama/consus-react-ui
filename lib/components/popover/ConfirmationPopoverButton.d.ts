import PropTypes from 'prop-types';
export interface ConfirmationPopoverButtonProps {
    header?: string;
    message: string;
    onAccept: () => void;
    onCancel?: () => void;
    positions?: string[];
    initialIsOpen?: boolean;
    onClick: () => void;
    className?: string;
}
export declare const ConfirmationPopoverButton: {
    ({ header, message, initialIsOpen, className, onAccept, onCancel, positions, ...props }: ConfirmationPopoverButtonProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        onAccept: PropTypes.Validator<(...args: any[]) => any>;
        onCancel: PropTypes.Requireable<(...args: any[]) => any>;
        message: PropTypes.Validator<string>;
        header: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        initialOpen: PropTypes.Requireable<boolean>;
    };
};
