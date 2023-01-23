import PropTypes from 'prop-types';
export interface HeaderLink {
    id: string;
    link: string;
    label: string;
}
export interface HeaderProps {
    appName: string;
    active?: string;
    className?: string;
    centerButtons?: HeaderLink[];
    rightButtons?: HeaderLink[];
    [props: string]: any;
}
export declare const Header: {
    ({ appName, className, centerButtons, rightButtons, active, ...props }: HeaderProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        appName: PropTypes.Validator<string>;
        className: PropTypes.Requireable<string>;
        active: PropTypes.Requireable<string>;
        centerButtons: PropTypes.Requireable<(PropTypes.InferProps<{
            id: PropTypes.Validator<string>;
            link: PropTypes.Validator<string>;
            label: PropTypes.Validator<string>;
        }> | null | undefined)[]>;
        rightButtons: PropTypes.Requireable<(PropTypes.InferProps<{
            id: PropTypes.Validator<string>;
            link: PropTypes.Validator<string>;
            label: PropTypes.Validator<string>;
        }> | null | undefined)[]>;
    };
};
