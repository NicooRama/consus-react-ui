import PropTypes from 'prop-types';
import { ReactElement } from "react";
export interface TagProps {
    children: ReactElement | string;
    className?: string;
    active?: boolean;
    onClick: (...params: any) => void;
    [props: string]: any;
}
export declare const Tag: {
    ({ children, className, active, onClick, ...props }: TagProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        children: PropTypes.Requireable<any>;
        active: PropTypes.Requireable<boolean>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
};
