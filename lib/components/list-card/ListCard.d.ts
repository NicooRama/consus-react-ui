import { ReactElement } from 'react';
import PropTypes from 'prop-types';
import { ConsusTheme } from "../../styles/theme.interface";
export declare const styles: (theme: ConsusTheme) => {
    padding: number;
    display: string;
    '.card-content': {
        padding: string;
        width: string;
    };
    '&.clickeable': {
        cursor: string;
    };
};
export interface ListCardProps {
    children: ReactElement | string;
    clickeable?: boolean;
    onClick?: () => void;
    active?: boolean;
    className?: string;
}
export declare const ListCard: {
    ({ children, onClick, active, className }: ListCardProps): import("@emotion/react/jsx-runtime").JSX.Element;
    propTypes: {
        active: PropTypes.Requireable<boolean>;
        onClick: PropTypes.Requireable<(...args: any[]) => any>;
        className: PropTypes.Requireable<string>;
        children: PropTypes.Validator<string | number | boolean | {} | PropTypes.ReactElementLike | PropTypes.ReactNodeArray>;
        clickeable: PropTypes.Requireable<boolean>;
    };
};
