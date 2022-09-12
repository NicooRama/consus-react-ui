import PropTypes from 'prop-types';
export interface SelectEntityCardProps {
    text: string;
    className?: string;
}
export declare const SelectEntityCard: {
    ({ className, text }: SelectEntityCardProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        text: PropTypes.Validator<string>;
        className: PropTypes.Requireable<string>;
    };
};
