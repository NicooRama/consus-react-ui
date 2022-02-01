import PropTypes from 'prop-types';
import { ThemeColorIndex } from '../../styles/theme.interface';
export interface InteractiveButtonProps {
    icon: any;
    active?: boolean;
    onClick: () => void;
    color?: ThemeColorIndex;
    onCorner?: boolean;
    className?: string;
    [props: string]: any;
}
export declare const InteractiveButton: {
    ({ icon, onClick, color, onCorner, active, className, ...props }: InteractiveButtonProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        icon: PropTypes.Validator<string | object>;
        active: PropTypes.Requireable<boolean>;
        onCorner: PropTypes.Requireable<boolean>;
        color: PropTypes.Requireable<string>;
        onClick: PropTypes.Validator<(...args: any[]) => any>;
    };
};
