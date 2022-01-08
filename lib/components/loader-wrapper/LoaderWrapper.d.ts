import PropTypes from 'prop-types';
import { ReactElement } from 'react';
export interface LoaderWrapperProps {
    loading: boolean;
    size?: number;
    center?: boolean;
    centerLoader?: boolean;
    centerWrapper?: boolean;
    className?: string;
    children: ReactElement | string;
}
export declare const LoaderWrapper: {
    ({ loading, children, size, center, centerLoader, centerWrapper, className }: LoaderWrapperProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        loading: PropTypes.Validator<boolean>;
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        size: PropTypes.Requireable<number>;
        center: PropTypes.Requireable<boolean>;
        className: PropTypes.Requireable<string>;
    };
};
