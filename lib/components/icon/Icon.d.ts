import PropTypes from 'prop-types';
import { ThemeColorIndex } from "../../styles/theme.interface";
export interface IconProps {
    icon: {
        viewBox: string;
        path: string;
    };
    className?: string;
    width?: number;
    height?: number;
    title?: string;
    color?: ThemeColorIndex;
    [props: string]: any;
}
export declare const Icon: {
    ({ icon, className, width, height, title, color, ...props }: IconProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        icon: PropTypes.Validator<PropTypes.InferProps<{
            path: PropTypes.Requireable<string>;
            viewBox: PropTypes.Requireable<string>;
        }>>;
        color: PropTypes.Requireable<string>;
        width: PropTypes.Requireable<number>;
        height: PropTypes.Requireable<number>;
        className: PropTypes.Requireable<string>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
    };
};
