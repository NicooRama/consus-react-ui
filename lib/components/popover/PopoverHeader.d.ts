import PropTypes from 'prop-types';
export interface PopoverHeaderProps {
    children: any;
    onClose: () => void;
}
export declare const PopoverHeader: {
    ({ children, onClose }: PopoverHeaderProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
    };
};
