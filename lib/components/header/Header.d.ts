import PropTypes from 'prop-types';
export interface HeaderLink {
    link: string;
    label: string;
}
export interface HeaderProps {
    appName: string;
    className?: string;
    centerButtons?: HeaderLink[];
    rightButtons?: HeaderLink[];
}
export declare const Header: {
    ({ appName, className, centerButtons, rightButtons, }: HeaderProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        appName: PropTypes.Validator<string>;
        className: PropTypes.Requireable<string>;
        centerButtons: PropTypes.Requireable<(PropTypes.InferProps<{
            link: PropTypes.Validator<string>;
            label: PropTypes.Validator<string>;
        }> | null | undefined)[]>;
        rightButtons: PropTypes.Requireable<(PropTypes.InferProps<{
            link: PropTypes.Validator<string>;
            label: PropTypes.Validator<string>;
        }> | null | undefined)[]>;
    };
};
