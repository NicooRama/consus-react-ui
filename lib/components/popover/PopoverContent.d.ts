import PropTypes from 'prop-types';
export interface PopoverContentProps {
    children: any;
}
export declare const PopoverContent: {
    ({ children, }: PopoverContentProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        className: PropTypes.Requireable<string>;
    };
};
