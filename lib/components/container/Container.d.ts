import PropTypes from 'prop-types';
export interface ContainerProps {
    children: any;
    className?: string;
}
export declare const Container: {
    ({ children, className }: ContainerProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        className: PropTypes.Requireable<string>;
    };
};
