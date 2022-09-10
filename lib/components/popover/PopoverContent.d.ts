import PropTypes from 'prop-types';
export declare const PopoverContent: {
    ({ children, ...props }: PopoverContentProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        className: PropTypes.Requireable<string>;
    };
};
export interface PopoverContentProps {
    children: any;
    [props: string]: any;
}
