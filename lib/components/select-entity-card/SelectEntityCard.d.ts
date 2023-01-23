import PropTypes from 'prop-types';
export interface SelectEntityCardProps {
    text: string;
    className?: string;
    [props: string]: any;
}
export declare const SelectEntityCard: {
    ({ className, text, ...props }: SelectEntityCardProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        text: PropTypes.Validator<string>;
        className: PropTypes.Requireable<string>;
    };
};
