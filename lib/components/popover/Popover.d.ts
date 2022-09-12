import PropTypes from 'prop-types';
export interface PopoverProps {
    header: any;
    isOpen: boolean;
    children: any;
    content: any;
    className?: string;
    onClose: () => void;
    contentStyles?: any;
    [props: string]: any;
}
export declare const Popover: {
    ({ header, isOpen, children, content, className, onClose, contentStyles, ...props }: PopoverProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        header: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        isOpen: PropTypes.Validator<boolean>;
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        content: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        className: PropTypes.Requireable<string>;
    };
};
