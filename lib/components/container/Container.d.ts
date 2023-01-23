import PropTypes from 'prop-types';
export interface ContainerProps {
    children: any;
    className?: string;
    [props: string]: any;
}
export declare const Container: {
    ({ children, className, ...props }: ContainerProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        className: PropTypes.Requireable<string>;
    };
};
