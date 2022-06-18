import { ReactElement } from 'react';
import PropTypes from 'prop-types';
import { ThemeColorIndex } from "../../styles/theme.interface";
export interface ButtonProps {
    onClick: (e?: any) => void;
    children: ReactElement | string | boolean | ReactElement[];
    active?: boolean;
    className?: string;
    color?: ThemeColorIndex;
    disabled?: boolean;
    [props: string]: any;
}
export declare const Button: {
    ({ onClick, children, active, className, color, disabled, ...props }: ButtonProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        active: PropTypes.Requireable<boolean>;
        disabled: PropTypes.Requireable<boolean>;
        onClick: PropTypes.Validator<(...args: any[]) => any>;
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        className: PropTypes.Requireable<string>;
    };
};
