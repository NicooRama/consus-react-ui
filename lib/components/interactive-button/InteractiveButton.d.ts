import PropTypes from 'prop-types';
import { ThemeColorIndex } from '../../styles/theme.interface';
export interface InteractiveButtonProps {
    icon: any;
    onClick: () => void;
    color?: ThemeColorIndex;
    onCorner?: boolean;
    className?: string;
}
export declare const InteractiveButton: {
    ({ icon, onClick, color, onCorner, className, ...props }: InteractiveButtonProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        className: PropTypes.Requireable<string>;
        icon: PropTypes.Validator<string | object>;
        onCorner: PropTypes.Requireable<boolean>;
        color: PropTypes.Requireable<string>;
        onClick: PropTypes.Validator<(...args: any[]) => any>;
    };
};
