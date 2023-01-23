import PropTypes from 'prop-types';
export declare const Loader: {
    ({ size, center, className, ...props }: {
        [x: string]: any;
        size?: number | undefined;
        center?: boolean | undefined;
        className?: string | undefined;
    }): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        size: PropTypes.Requireable<number>;
        center: PropTypes.Requireable<boolean>;
        className: PropTypes.Requireable<string>;
    };
};
