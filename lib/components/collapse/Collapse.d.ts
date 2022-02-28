import PropTypes from 'prop-types';
import { ReactElement } from "react";
export interface CollapseProps {
    title: string | (() => ReactElement);
    initialOpen?: boolean;
    children: any;
    className?: string;
}
export declare const Collapse: {
    ({ title: Title, children, initialOpen, className }: CollapseProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        title: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        initialOpen: PropTypes.Requireable<boolean>;
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        className: PropTypes.Requireable<string>;
    };
};
