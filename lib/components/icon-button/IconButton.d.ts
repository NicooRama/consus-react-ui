import PropTypes from 'prop-types';
import { ThemeColorIndex } from "../../styles/theme.interface";
export interface IconButtonProps {
    onClick: (e?: any) => void;
    icon: any;
    color?: ThemeColorIndex;
    variant?: 'normal' | 'reversed';
    mini?: boolean;
    circle?: boolean;
    children?: any;
    className?: string;
    iconClass?: string;
    [props: string]: any;
}
export interface CustomIconButtonProps extends Omit<IconButtonProps, 'icon'> {
}
export declare const IconButton: {
    ({ className, icon, iconClass, mini, circle, onClick, children, color, variant, ...props }: IconButtonProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        active: PropTypes.Requireable<boolean>;
        icon: PropTypes.Requireable<string | object>;
        variant: PropTypes.Requireable<string>;
        circle: PropTypes.Requireable<boolean>;
        mini: PropTypes.Requireable<boolean>;
        onClick: PropTypes.Validator<(...args: any[]) => any>;
        className: PropTypes.Requireable<string>;
        color: PropTypes.Requireable<string>;
    };
};
